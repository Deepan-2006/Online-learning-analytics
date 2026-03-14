import uuid
import math
import io
import pandas as pd
from typing import List, Optional
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import data_generator

app = FastAPI(title="Data Analytics Online Learning Platforms API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load mock data into memory
df_platforms, df_courses, df_students = data_generator.generate_data()

@app.get("/api/overview")
def get_overview():
    return {
        "totalPlatforms": len(df_platforms),
        "totalStudents": len(df_students),
        "totalCourses": len(df_courses),
        "activeStudents": int(df_platforms["Active Students"].sum()),
        "averageLearningTime": round(df_platforms["Average Learning Time"].mean(), 1)
    }

@app.get("/api/platforms")
def get_platforms():
    platforms = df_platforms.sort_values(by="Total Users", ascending=False).to_dict(orient="records")
    return platforms

@app.get("/api/courses/popular")
def get_popular_courses():
    courses = df_courses.sort_values(by="Total Students", ascending=False).head(20).to_dict(orient="records")
    return courses

@app.get("/api/students/top")
def get_top_students():
    top = df_students[df_students["Weakness Reason"] == "None"]
    top = top.sort_values(by=["Quiz Score", "Learning Hours"], ascending=[False, False]).head(10)
    top_records = top.to_dict(orient="records")
    for i, r in enumerate(top_records):
        r["Rank"] = i + 1
    return top_records

@app.get("/api/students/weak")
def get_weak_students():
    weak = df_students[df_students["Weakness Reason"] != "None"]
    weak = weak.sort_values(by=["Quiz Score", "Learning Hours"], ascending=[True, True]).head(50)
    return weak.to_dict(orient="records")

@app.post("/api/analyze")
async def analyze_dataset(file: UploadFile = File(...)):
    contents = await file.read()
    filename = file.filename
    
    try:
        if filename.endswith(".csv"):
            df = pd.read_csv(io.BytesIO(contents))
        elif filename.endswith((".xlsx", ".xls")):
            df = pd.read_excel(io.BytesIO(contents))
        else:
            raise HTTPException(status_code=400, detail="Unsupported file format. Please upload CSV or Excel.")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error reading file: {str(e)}")

    if df.empty:
        raise HTTPException(status_code=400, detail="The uploaded file is empty.")

    # Basic Info
    rows, cols = df.shape
    column_names = df.columns.tolist()
    missing_values = df.isnull().sum().to_dict()
    column_types = {col: str(dtype) for col, dtype in df.dtypes.items()}
    
    # Statistical Summary for numeric columns
    numeric_df = df.select_dtypes(include=['number'])
    stats_summary = numeric_df.describe().to_dict()
    
    # Preview (first 10 rows)
    preview = df.head(10).fillna("").to_dict(orient="records")
    
    # Categorical/Numeric column detection
    numeric_cols = numeric_df.columns.tolist()
    categorical_cols = df.select_dtypes(include=['object', 'category']).columns.tolist()
    
    # Generate Insights
    insights = []
    if not numeric_df.empty:
        for col in numeric_cols:
            max_val = df[col].max()
            min_val = df[col].min()
            avg_val = df[col].mean()
            insights.append(f"Average {col}: {avg_val:.2f} (Range: {min_val} to {max_val})")
            
    if categorical_cols:
        for col in categorical_cols:
            top_val = df[col].mode()[0] if not df[col].mode().empty else "N/A"
            insights.append(f"Most frequent {col}: {top_val}")

    # Weak student detection (if relevant columns exist)
    weak_students = []
    # Heuristic: search for components related to scores/grades/completion
    score_col = next((c for c in df.columns if 'score' in c.lower() or 'grade' in c.lower()), None)
    comp_col = next((c for c in df.columns if 'comp' in c.lower() or 'progress' in c.lower()), None)
    name_col = next((c for c in df.columns if 'name' in c.lower()), column_names[0])
    
    if score_col:
        # Assuming score is out of 100
        is_weak = df[score_col] < 40
        if comp_col:
            is_weak = is_weak | (df[comp_col] < 50)
            
        weak_df = df[is_weak].head(50).fillna("")
        weak_students = weak_df.to_dict(orient="records")

    # Top students
    top_students = []
    if score_col:
        top_df = df.sort_values(by=score_col, ascending=False).head(10).fillna("")
        top_students = top_df.to_dict(orient="records")

    # Data for charts
    charts_data = {
        "bar": {},
        "pie": {},
        "line": {},
        "heatmap": {}
    }
    
    if categorical_cols and numeric_cols:
        cat = categorical_cols[0]
        num = numeric_cols[0]
        # Bar Chart: Group by first categorical, mean of first numeric
        bar_data = df.groupby(cat)[num].mean().sort_values(ascending=False).head(10).to_dict()
        charts_data["bar"] = {"labels": list(bar_data.keys()), "values": list(bar_data.values()), "x": cat, "y": num}
        
        # Pie Chart: Distribution of first categorical
        pie_data = df[cat].value_counts().head(5).to_dict()
        charts_data["pie"] = {"labels": list(pie_data.keys()), "values": list(pie_data.values()), "label": cat}

    if numeric_df.shape[1] >= 2:
        # Heatmap correlation
        corr = numeric_df.corr().fillna(0).to_dict()
        charts_data["heatmap"] = corr

    return {
        "summary": {
            "rows": rows,
            "columns": cols,
            "columnNames": column_names,
            "missingValues": sum(missing_values.values()),
            "columnTypes": column_types
        },
        "preview": preview,
        "insights": insights,
        "weakStudents": weak_students,
        "topStudents": top_students,
        "stats": stats_summary,
        "charts": charts_data
    }

@app.get("/api/predict/dropout")
def get_student_dropout_prediction(student_id: str):
    student = df_students[df_students["Student ID"] == student_id]
    if student.empty:
        return {"error": "Student not found"}
    record = student.iloc[0]
    
    score = record["Quiz Score"]
    completion = record["Completion Rate"]
    
    probability = 100 - ((score * 0.5) + (completion * 0.5))
    if record["Weakness Reason"] != "None":
        probability += 20
        
    probability = min(max(probability, 5.0), 95.0)
    
    return {
        "student_id": student_id,
        "name": record["Student Name"],
        "dropout_probability": round(probability, 1),
        "risk_level": "High" if probability > 60 else "Medium" if probability > 30 else "Low"
    }

@app.get("/api/recommend/courses")
def get_course_recommendations(student_id: str):
    student = df_students[df_students["Student ID"] == student_id]
    if student.empty:
        return {"error": "Student not found"}
    record = student.iloc[0]
    
    matching_courses = df_courses[df_courses["Course Name"] == record["Course Enrolled"]]
    if matching_courses.empty:
        category = "Data Science"
    else:
        category = matching_courses.iloc[0]["Category"]
        
    recommendations = df_courses[(df_courses["Category"] == category) & (df_courses["Course Name"] != record["Course Enrolled"])]
    recommendations = recommendations.sort_values(by="Total Students", ascending=False).head(3).to_dict(orient="records")
    return recommendations

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
