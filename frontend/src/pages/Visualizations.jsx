import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getPlatforms, getPopularCourses } from '../utils/api';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, ScatterChart, Scatter, ZAxis, Legend, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { Maximize2, RefreshCw } from 'lucide-react';

const Visualizations = () => {
  const [platforms, setPlatforms] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    getPlatforms().then(res => setPlatforms(res.data.slice(0, 15)));
    getPopularCourses().then(res => setCourses(res.data.slice(0, 10)));
  }, []);

  // Mock heatmap data for User Activity Hours
  const heatmapData = [
    { day: 'Mon', hour: '0-4', val: 20 }, { day: 'Mon', hour: '4-8', val: 40 }, { day: 'Mon', hour: '8-12', val: 85 }, { day: 'Mon', hour: '12-16', val: 95 }, { day: 'Mon', hour: '16-20', val: 70 }, { day: 'Mon', hour: '20-24', val: 50 },
    { day: 'Tue', hour: '0-4', val: 15 }, { day: 'Tue', hour: '4-8', val: 35 }, { day: 'Tue', hour: '8-12', val: 90 }, { day: 'Tue', hour: '12-16', val: 100 }, { day: 'Tue', hour: '16-20', val: 80 }, { day: 'Tue', hour: '20-24', val: 45 },
    { day: 'Wed', hour: '0-4', val: 25 }, { day: 'Wed', hour: '4-8', val: 45 }, { day: 'Wed', hour: '8-12', val: 75 }, { day: 'Wed', hour: '12-16', val: 90 }, { day: 'Wed', hour: '16-20', val: 85 }, { day: 'Wed', hour: '20-24', val: 60 },
    { day: 'Thu', hour: '0-4', val: 10 }, { day: 'Thu', hour: '4-8', val: 30 }, { day: 'Thu', hour: '8-12', val: 85 }, { day: 'Thu', hour: '12-16', val: 95 }, { day: 'Thu', hour: '16-20', val: 75 }, { day: 'Thu', hour: '20-24', val: 55 },
    { day: 'Fri', hour: '0-4', val: 30 }, { day: 'Fri', hour: '4-8', val: 50 }, { day: 'Fri', hour: '8-12', val: 95 }, { day: 'Fri', hour: '12-16', val: 110 }, { day: 'Fri', hour: '16-20', val: 90 }, { day: 'Fri', hour: '20-24', val: 65 },
  ];

  const radarData = [
    { subject: 'Engagement', A: 120, B: 110, fullMark: 150 },
    { subject: 'Completion', A: 98, B: 130, fullMark: 150 },
    { subject: 'Difficulty', A: 86, B: 130, fullMark: 150 },
    { subject: 'Rating', A: 99, B: 100, fullMark: 150 },
    { subject: 'Retention', A: 85, B: 90, fullMark: 150 },
    { subject: 'ROI', A: 65, B: 85, fullMark: 150 },
  ];

  return (
    <Layout title="Interactive Analytics Canvas">
      <div className="flex justify-end gap-3 mb-8">
        <button className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest text-white/70 hover:bg-white/10 transition-all">
          <RefreshCw size={14} /> Refresh Data
        </button>
        <button className="flex items-center gap-2 bg-indigo-600 border border-indigo-600 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest text-white hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20">
          <Maximize2 size={14} /> Full Screen
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Platform Ranking - Bar Chart */}
        <div className="bg-brand-surface p-6 rounded-2xl shadow-sm border border-white/5">
          <h2 className="text-lg font-bold text-white mb-6 tracking-tight">Platform Ranking (Top 15)</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platforms}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="Platform Name" hide />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 10}} />
                <Tooltip 
                  contentStyle={{backgroundColor: '#11141b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 12px rgba(0,0,0,0.5)'}}
                  itemStyle={{color: '#fff'}}
                />
                <Bar dataKey="Total Users" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Course Completion Chart - Radar */}
        <div className="bg-brand-surface p-6 rounded-2xl shadow-sm border border-white/5">
          <h2 className="text-lg font-bold text-white mb-6 tracking-tight">Metric Comparison: Platform vs avg</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 10}} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                <Radar name="Platform A" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.4} />
                <Radar name="Global Avg" dataKey="B" stroke="#10b981" fill="#10b981" fillOpacity={0.4} />
                <Legend iconType="circle" wrapperStyle={{fontSize: '10px', paddingTop: '10px'}} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* User Activity Heatmap Simulation */}
        <div className="bg-brand-surface p-6 rounded-2xl shadow-sm border border-white/5">
          <h2 className="text-lg font-bold text-white mb-6 tracking-tight">User Activity Heatmap (Peak Hours)</h2>
          <div className="h-80 flex flex-col">
            <div className="flex-1 grid grid-cols-6 grid-rows-5 gap-2">
              {heatmapData.map((d, i) => (
                <div 
                  key={i} 
                  className="rounded-md transition-all hover:scale-110 cursor-help border border-white/5"
                  style={{
                    backgroundColor: `rgba(99, 102, 241, ${d.val / 100})`
                  }}
                  title={`${d.day} at ${d.hour}: ${d.val} users`}
                ></div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-[10px] uppercase font-black tracking-widest text-white/20 px-2">
               <span>0:00</span>
               <span>4:00</span>
               <span>8:00</span>
               <span>12:00</span>
               <span>16:00</span>
               <span>20:00</span>
            </div>
          </div>
        </div>

        {/* Daily Platform Visits - Line Chart */}
        <div className="bg-brand-surface p-6 rounded-2xl shadow-sm border border-white/5">
          <h2 className="text-lg font-bold text-white mb-6 tracking-tight">Aggregate Daily Visits (50 Platforms)</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={[
                { date: '03-01', visits: 125000 },
                { date: '03-02', visits: 132000 },
                { date: '03-03', visits: 145000 },
                { date: '03-04', visits: 128000 },
                { date: '03-05', visits: 156000 },
                { date: '03-06', visits: 168000 },
                { date: '03-07', visits: 142000 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 10}} />
                <Tooltip 
                  contentStyle={{backgroundColor: '#11141b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 12px rgba(0,0,0,0.5)'}}
                  itemStyle={{color: '#fff'}}
                />
                <Line type="monotone" dataKey="visits" stroke="#a855f7" strokeWidth={4} dot={{ r: 6, fill: '#a855f7', strokeWidth: 2, stroke: '#11141b' }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Visualizations;
