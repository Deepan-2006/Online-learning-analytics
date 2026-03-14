import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getPopularCourses } from '../utils/api';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { Book, GraduationCap, Trophy } from 'lucide-react';

const CourseAnalysis = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    getPopularCourses().then(res => setCourses(res.data));
  }, []);

  const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e', '#06b6d4'];

  const categoryData = courses.reduce((acc, curr) => {
    const existing = acc.find(a => a.name === curr.Category);
    if (existing) existing.value += 1;
    else acc.push({ name: curr.Category, value: 1 });
    return acc;
  }, []);

  return (
    <Layout title="Course Popularity Analysis">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-1 bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
          <h2 className="text-xl font-bold text-slate-800 mb-8 self-start">Courses by Category</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 w-full mt-8">
            {categoryData.slice(0, 6).map((cat, i) => (
              <div key={cat.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></div>
                <span className="text-xs font-medium text-slate-600 truncate">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Popularity vs Completion Rate</h2>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={courses.slice(0, 8)}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="Course Name" hide />
                <YAxis yAxisId="left" orientation="left" stroke="#6366f1" axisLine={false} tickLine={false} />
                <YAxis yAxisId="right" orientation="right" stroke="#10b981" axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                <Bar yAxisId="left" dataKey="Total Students" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="Completion Rate" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-8 mt-4 text-sm font-medium">
             <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-indigo-500 rounded"></div>
                <span className="text-slate-600">Total Enrolled</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-emerald-500 rounded"></div>
                <span className="text-slate-600">Completion %</span>
             </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-800">Top Trending Courses</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-px bg-slate-100">
          {courses.slice(0, 12).map((course, idx) => (
            <div key={idx} className="bg-white p-6 hover:bg-slate-50 transition-colors flex flex-col h-full">
              <div className="text-xs font-bold text-indigo-600 mb-2 uppercase tracking-wider">{course.Category}</div>
              <h3 className="text-lg font-bold text-slate-800 mb-4 line-clamp-2 leading-tight flex-1">{course['Course Name']}</h3>
              <div className="space-y-3 mt-auto">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Platform</span>
                  <span className="font-bold text-slate-700">{course.Platform}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Students</span>
                  <span className="font-bold text-slate-700">{course['Total Students'].toLocaleString()}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-indigo-500 h-full rounded-full" 
                    style={{width: `${course['Completion Rate']}%`}}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default CourseAnalysis;
