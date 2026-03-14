import React from 'react';
import Sidebar from './Sidebar';
import { Search, Bell, User } from 'lucide-react';

const Layout = ({ children, title }) => {
  return (
    <div className="flex bg-brand-dark min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        {/* Top Navbar */}
        <header className="h-20 bg-brand-dark/50 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-8 sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-white uppercase tracking-tight">{title}</h1>
          
          <div className="flex items-center gap-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input 
                type="text" 
                placeholder="Search analytics..." 
                className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 w-64 focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-white text-sm"
              />
            </div>
            
            <div className="flex items-center gap-4">
              <button className="p-2 text-white/50 hover:bg-white/10 rounded-full transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-indigo-500 rounded-full border-2 border-brand-dark"></span>
              </button>
              <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>
        
        {/* Content Area */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
