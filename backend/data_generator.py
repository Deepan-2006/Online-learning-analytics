import pandas as pd
import numpy as np
import random

# Platforms
PLATFORMS = [
    "Udemy", "Coursera", "edX", "GeeksforGeeks", "GUVI", "Skillshare", 
    "LinkedIn Learning", "Pluralsight", "DataCamp", "Codecademy",
    "Udacity", "Khan Academy", "FutureLearn", "Simplilearn", "Treehouse",
    "Domestika", "MasterClass", "Springboard", "freeCodeCamp", "Educative",
    "CodeSignal", "LeetCode", "HackerRank", "Codewars", "Kaggle",
    "Alibaba Cloud Academy", "AWS Training", "Google Cloud Skills", "SoloLearn", "Brilliant",
    "W3Schools", "Scrimba", "Frontend Masters", "Laracasts", "Egghead",
    "Databricks Academy", "MathWorks", "JetBrains Academy", "CBT Nuggets", "ITProTV",
    "A Cloud Guru", "Cloud Academy", "HackTheBox", "TryHackMe", "Code.org",
    "Skillsoft", "Cybrary", "Udemy for Business", "Open University", "Stanford Online"
]

CATEGORIES = ["Data Science", "Web Development", "AI/ML", "Cybersecurity", "Cloud Computing", "Mobile Dev", "Software Engineering", "UI/UX", "Business Analytics", "DevOps"]

def generate_data():
    np.random.seed(42)
    random.seed(42)
    
    # 1. Platforms Data
    platform_data = []
    for platform in PLATFORMS:
        total_users = random.randint(5000, 500000)
        active_users = int(total_users * random.uniform(0.1, 0.4))
        platform_data.append({
            "Platform Name": platform,
            "Total Users": total_users,
            "Total Courses": random.randint(50, 1000),
            "Active Students": active_users,
            "Daily Visits": int(active_users * random.uniform(0.05, 0.3)),
            "Average Learning Time": round(random.uniform(0.5, 4.0), 1),  # hours/day
            "Completion Rate": round(random.uniform(20, 80), 1)
        })
    df_platforms = pd.DataFrame(platform_data)
    
    # 2. Courses Data (200+ courses)
    course_names = []
    for i in range(250):
        category = random.choice(CATEGORIES)
        course_names.append(f"Complete {category} Bootcamp {random.randint(2020, 2025)}")
    
    courses_data = []
    for i, cname in enumerate(course_names):
        platform = random.choice(PLATFORMS)
        students = random.randint(100, 20000)
        courses_data.append({
            "Course ID": f"C{i+1}",
            "Course Name": cname,
            "Category": random.choice(CATEGORIES),
            "Platform": platform,
            "Total Students": students,
            "Completion Rate": round(random.uniform(10, 90), 1),
            "Rating": round(random.uniform(3.5, 5.0), 1)
        })
    df_courses = pd.DataFrame(courses_data)
    
    # 3. Students Data (10,000+ students)
    num_students = 10000
    first_names = ["Arun", "Priya", "Rahul", "Neha", "Amit", "Kavita", "Suresh", "Divya", "Vikram", "Anjali", "Rohan", "Sneha", "Karan", "Pooja", "Deepak"]
    last_names = ["Kumar", "Sharma", "Singh", "Patel", "Gupta", "Verma", "Reddy", "Nair", "Das", "Jain"]
    
    students_data = []
    for i in range(num_students):
        fname = random.choice(first_names)
        lname = random.choice(last_names)
        course = random.choice(courses_data)
        
        # Determine if strong or weak (for realism)
        is_weak = random.random() < 0.2  # 20% weak students
        
        if is_weak:
            score = round(random.uniform(10, 55), 1)
            learning_hours = round(random.uniform(5, 30), 1)
            completion = round(random.uniform(5, 40), 1)
            reason = random.choice(["Low activity", "Incomplete course", "Poor quiz scores", "Skipped modules"])
        else:
            score = round(random.uniform(60, 100), 1)
            learning_hours = round(random.uniform(40, 250), 1)
            completion = round(random.uniform(50, 100), 1)
            reason = "None"
            
        students_data.append({
            "Student ID": f"S{i+1}",
            "Student Name": f"{fname} {lname}",
            "Platform Name": course["Platform"],
            "Course Enrolled": course["Course Name"],
            "Learning Hours": learning_hours,
            "Quiz Score": score,
            "Completion Rate": completion,
            "Activity Time": learning_hours * 60, # minutes
            "Weakness Reason": reason
        })
    df_students = pd.DataFrame(students_data)
    
    return df_platforms, df_courses, df_students
