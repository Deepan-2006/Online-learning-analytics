import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getPlatforms } from '../utils/api';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { Search, Filter, ArrowUpRight } from 'lucide-react';

const PlatformAnalysis = () => {
  const [platforms, setPlatforms] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    getPlatforms().then(res => setPlatforms(res.data));
  }, []);

  const filteredPlatforms = platforms.filter(p => 
    p['Platform Name'].toLowerCase().includes(searchTerm.toLowerCase())
  );

  const top10Platforms = platforms.slice(0, 10);

  return (
    <Layout title="Platform Comparison">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />
          <input 
            type="text" 
            placeholder="Search platforms..." 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-white"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 bg-white/5 border border-white/10 px-6 py-3 rounded-xl font-medium text-white/70 hover:bg-white/10 transition-colors shadow-sm">
          <Filter size={18} />
          Filters
        </button>
      </div>

      {/* Top 10 Bar Chart */}
      <div className="bg-brand-surface p-8 rounded-2xl shadow-sm border border-white/5 mb-8">
        <h2 className="text-xl font-bold text-white mb-6">Top 10 Platforms by User Base</h2>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={top10Platforms} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="Platform Name" 
                type="category" 
                axisLine={false} 
                tickLine={false} 
                width={150}
                tick={{fill: 'rgba(255,255,255,0.5)', fontWeight: 500, fontSize: 13}}
              />
              <Tooltip 
                cursor={{fill: 'rgba(255,255,255,0.02)'}}
                contentStyle={{backgroundColor: '#11141b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 12px rgba(0,0,0,0.5)'}}
                itemStyle={{color: '#fff'}}
              />
              <Bar dataKey="Total Users" radius={[0, 4, 4, 0]} barSize={32}>
                {top10Platforms.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#6366f1' : 'rgba(99, 102, 241, 0.4)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Platforms Table */}
      <div className="bg-brand-surface rounded-2xl shadow-sm border border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">All Platforms ({filteredPlatforms.length})</h2>
          <button className="text-indigo-400 font-semibold text-sm hover:underline">Download CSV</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-white/40 uppercase text-[10px] font-black tracking-widest">
              <tr>
                <th className="px-6 py-4">Platform Name</th>
                <th className="px-6 py-4">Total Users</th>
                <th className="px-6 py-4">Active %</th>
                <th className="px-6 py-4">Daily Visits</th>
                <th className="px-6 py-4">Avg Time</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              {filteredPlatforms.map((p, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="font-bold text-white group-hover:text-indigo-400 transition-colors">{p['Platform Name']}</span>
                  </td>
                  <td className="px-6 py-4 font-medium">{p['Total Users'].toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                       <span className="text-xs font-bold text-white/60">{Math.round((p['Active Students']/p['Total Users'])*100)}%</span>
                       <div className="w-20 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className="bg-indigo-500 h-full rounded-full" 
                            style={{width: `${(p['Active Students']/p['Total Users'])*100}%`}}
                          ></div>
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium">{p['Daily Visits'].toLocaleString()}</td>
                  <td className="px-6 py-4 font-medium">{p['Average Learning Time']}h</td>
                  <td className="px-6 py-4">
                    <button className="text-white/20 hover:text-indigo-400 transition-colors">
                      <ArrowUpRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default PlatformAnalysis;
