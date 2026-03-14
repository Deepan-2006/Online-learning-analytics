import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Layers, 
  BookOpen, 
  Users, 
  AlertTriangle, 
  BarChart3,
  TrendingUp,
  Database
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Platform Analysis', path: '/platforms', icon: <Layers size={20} /> },
    { name: 'Course Analysis', path: '/courses', icon: <BookOpen size={20} /> },
    { name: 'Student Performance', path: '/students', icon: <Users size={20} /> },
    { name: 'Dataset Analyzer', path: '/dataset-analyzer', icon: <Database size={20} /> },
    { name: 'Weak Student Detection', path: '/weak-students', icon: <AlertTriangle size={20} /> },
    { name: 'Visualizations', path: '/visualizations', icon: <BarChart3 size={20} /> },
  ];

  return (
    <div className="w-64 h-screen sidebar-gradient flex flex-col fixed left-0 top-0 shadow-2xl">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="bg-white/10 p-2 rounded-xl border border-white/20">
            <TrendingUp className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">LearnAnalytics</span>
        </div>
        
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-white/15 text-white font-semibold shadow-lg backdrop-blur-sm' 
                    : 'text-white/60 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
      
      <div className="mt-auto p-6">
        <div className="bg-black/20 rounded-2xl p-4 text-white border border-white/10">
          <p className="text-[10px] text-white/40 uppercase font-black tracking-widest mb-1">Project Status</p>
          <p className="text-sm font-medium">Full Analysis Ready</p>
          <div className="w-full bg-white/10 h-1 rounded-full mt-3">
            <div className="bg-indigo-400 h-1 rounded-full w-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
