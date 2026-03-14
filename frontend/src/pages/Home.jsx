import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getOverview, getTopStudents, getWeakStudents } from '../utils/api';
import { 
  Users, 
  Layers, 
  BookOpen, 
  Clock,
  TrendingUp,
  AlertTriangle,
  Award,
  ChevronRight
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';

const Home = () => {
  const [stats, setStats] = useState(null);
  const [topStudents, setTopStudents] = useState([]);
  const [weakStudents, setWeakStudents] = useState([]);

  useEffect(() => {
    getOverview().then(res => setStats(res.data));
    getTopStudents().then(res => setTopStudents(res.data));
    getWeakStudents().then(res => setWeakStudents(res.data.slice(0, 5)));
  }, []);

  const statCards = [
    { title: 'Total Platforms', value: stats?.totalPlatforms, icon: <Layers />, color: 'bg-blue-500' },
    { title: 'Total Students', value: stats?.totalStudents, icon: <Users />, color: 'bg-purple-500' },
    { title: 'Total Courses', value: stats?.totalCourses, icon: <BookOpen />, color: 'bg-emerald-500' },
    { title: 'Avg Learn Time', value: `${stats?.averageLearningTime}h`, icon: <Clock />, color: 'bg-orange-500' },
  ];

  const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#f43f5e', '#f97316'];

  return (
    <Layout title="Dashboard Overview">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, idx) => (
          <div key={idx} className="bg-brand-surface p-6 rounded-2xl shadow-sm border border-white/5 flex items-center justify-between hover:border-white/10 transition-all cursor-default group">
            <div>
              <p className="text-white/40 text-xs uppercase font-black tracking-widest">{card.title}</p>
              <p className="text-3xl font-bold mt-1 text-white">{card.value || '...'}</p>
            </div>
            <div className={`${card.color} p-3 rounded-xl text-white shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform`}>
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-brand-surface p-6 rounded-2xl shadow-sm border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white tracking-tight">Learning Activity Trend</h2>
            <select className="bg-white/5 border border-white/10 rounded-lg text-xs text-white px-3 py-1.5 outline-none focus:ring-1 focus:ring-indigo-500">
              <option className="bg-brand-dark">Last 7 Days</option>
              <option className="bg-brand-dark">Last 30 Days</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[
                { name: 'Mon', value: 3400 },
                { name: 'Tue', value: 4500 },
                { name: 'Wed', value: 4200 },
                { name: 'Thu', value: 5800 },
                { name: 'Fri', value: 6500 },
                { name: 'Sat', value: 4800 },
                { name: 'Sun', value: 5100 },
              ]}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{backgroundColor: '#11141b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)'}} 
                  itemStyle={{color: '#fff'}}
                />
                <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Performers Card */}
        <div className="bg-brand-surface p-6 rounded-2xl shadow-sm border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white tracking-tight">Top Performers</h2>
            <Award className="text-yellow-500" />
          </div>
          <div className="space-y-4">
            {topStudents.slice(0, 5).map((student, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group cursor-default">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-indigo-400 font-bold border border-white/5 group-hover:border-indigo-500/50 transition-colors">
                    {student['Student Name'][0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{student['Student Name']}</p>
                    <p className="text-xs text-white/40">{student['Platform Name']}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-indigo-400">{student['Quiz Score']}%</p>
                  <p className="text-[10px] text-white/20 font-medium uppercase tracking-widest">Score</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2.5 bg-white/5 text-white/80 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-indigo-600 hover:text-white rounded-xl transition-all border border-white/10">
            View Leaderboard <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Platform Comparison Preview */}
        <div className="bg-brand-surface p-6 rounded-2xl shadow-sm border border-white/5">
          <h2 className="text-lg font-bold text-white mb-6 tracking-tight">Course Distribution</h2>
          <div className="h-64 flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Web Dev', value: 400 },
                    { name: 'Data Science', value: 300 },
                    { name: 'AI/ML', value: 300 },
                    { name: 'Cloud', value: 200 },
                    { name: 'DevOps', value: 150 },
                  ]}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statCards.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{backgroundColor: '#11141b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)'}}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3 pl-4">
              {['Web Dev', 'Data Science', 'AI/ML', 'Cloud', 'DevOps'].map((cat, i) => (
                <div key={cat} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></div>
                  <span className="text-xs font-medium text-white/60 tracking-tight">{cat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weakness Alert Section */}
        <div className="bg-brand-surface p-6 rounded-2xl shadow-sm border border-white/5 border-l-4 border-l-red-500/50">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white tracking-tight">Critical: Dropout Risk</h2>
            <div className="bg-red-500/10 p-2 rounded-lg text-red-500 animate-pulse">
               <AlertTriangle size={20} />
            </div>
          </div>
          <div className="space-y-3">
            {weakStudents.map((student, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-red-500/30 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 font-bold border border-red-500/20">
                    {student['Student Name'][0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{student['Student Name']}</p>
                    <p className="text-xs text-red-400 font-medium uppercase tracking-tighter opacity-70 group-hover:opacity-100">{student['Weakness Reason']}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-red-500">{student['Quiz Score']}%</p>
                  <p className="text-[10px] text-white/20 font-medium uppercase tracking-widest">Critical</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;
