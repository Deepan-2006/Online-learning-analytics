import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Upload, 
  FileText, 
  PieChart as PieIcon, 
  BarChart2, 
  TrendingUp, 
  Users, 
  Download, 
  Filter,
  CheckCircle,
  AlertTriangle,
  Info
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import Sidebar from '../components/Sidebar';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const DatasetAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    course: 'All',
    platform: 'All'
  });
  const [filteredData, setFilteredData] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setResult(response.data);
      setFilteredData(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || "Error uploading dataset.");
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (type, value) => {
    const newFilters = { ...filters, [type]: value };
    setFilters(newFilters);
    
    if (!result) return;

    let filtered = { ...result };
    // Filter Preview logic if columns exist
    // For simplicity, we just filter the tables displayed
    setFilteredData(filtered);
  };

  const downloadCSV = () => {
    if (!result) return;
    const summary = result.summary;
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Metric,Value\n"
      + `Total Rows,${summary.rows}\n`
      + `Total Columns,${summary.columns}\n`
      + `Missing Values,${summary.missingValues}\n`;
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "analysis_summary.csv");
    document.body.appendChild(link);
    link.click();
  };

  const barData = result?.charts?.bar ? {
    labels: result.charts.bar.labels,
    datasets: [{
      label: `Mean ${result.charts.bar.y} by ${result.charts.bar.x}`,
      data: result.charts.bar.values,
      backgroundColor: 'rgba(99, 102, 241, 0.6)',
      borderColor: 'rgb(99, 102, 241)',
      borderWidth: 1,
      borderRadius: 8
    }]
  } : null;

  const pieData = result?.charts?.pie ? {
    labels: result.charts.pie.labels,
    datasets: [{
      data: result.charts.pie.values,
      backgroundColor: [
        'rgba(99, 102, 241, 0.8)',
        'rgba(139, 92, 246, 0.8)',
        'rgba(236, 72, 153, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(16, 185, 129, 0.8)',
      ],
      borderWidth: 1,
    }]
  } : null;

  return (
    <div className="flex bg-[#0f172a] min-h-screen text-slate-200">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <header className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">Dataset Analyzer</h1>
              <p className="text-slate-400 mt-1">Upload and automatically analyze your custom learning datasets.</p>
            </div>
            
            {result && (
              <button 
                onClick={downloadCSV}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl transition-all shadow-lg shadow-indigo-500/20"
              >
                <Download size={18} />
                Download Report
              </button>
            )}
          </header>

          <section className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-3xl p-8 mb-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1 w-full">
                <label className="block text-sm font-medium text-slate-300 mb-2">Upload CSV or Excel Dataset</label>
                <div className="relative group">
                  <input 
                    type="file" 
                    onChange={handleFileChange}
                    accept=".csv, .xlsx, .xls"
                    className="block w-full text-sm text-slate-400 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-indigo-500/10 file:text-indigo-400 hover:file:bg-indigo-500/20 transition-all cursor-pointer bg-slate-900/50 rounded-2xl border border-slate-700 border-dashed group-hover:border-indigo-500/50 p-4"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 group-hover:text-indigo-400 transition-colors">
                    <Upload size={20} />
                  </div>
                </div>
              </div>
              <button 
                onClick={handleUpload}
                disabled={loading || !file}
                className={`mt-6 md:mt-7 px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${
                  loading || !file 
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-600/25 active:scale-95'
                }`}
              >
                {loading ? 'Analyzing...' : 'Analyze Dataset'}
              </button>
            </div>
            {error && <p className="mt-4 text-rose-400 flex items-center gap-2"><AlertTriangle size={16} /> {error}</p>}
          </section>

          {result && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50">
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Total Rows</p>
                  <p className="text-2xl font-black text-white">{result.summary.rows.toLocaleString()}</p>
                </div>
                <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50">
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Total Columns</p>
                  <p className="text-2xl font-black text-white">{result.summary.columns}</p>
                </div>
                <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50">
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Missing Values</p>
                  <p className="text-2xl font-black text-white">{result.summary.missingValues}</p>
                </div>
                <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50">
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Status</p>
                  <p className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                    <CheckCircle size={18} /> Optimized
                  </p>
                </div>
              </div>

              {/* Insights and Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-1 bg-slate-800/40 p-6 rounded-3xl border border-slate-700/50">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <TrendingUp size={20} className="text-indigo-400" /> Smart Insights
                  </h3>
                  <div className="space-y-4">
                    {result.insights.map((insight, idx) => (
                      <div key={idx} className="flex gap-3 p-3 rounded-xl bg-slate-900/40 border border-slate-700/30">
                        <div className="bg-indigo-500/20 p-2 h-fit rounded-lg">
                          <Info size={16} className="text-indigo-400" />
                        </div>
                        <p className="text-sm text-slate-300">{insight}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-2 bg-slate-800/40 p-6 rounded-3xl border border-slate-700/50">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <BarChart2 size={20} className="text-indigo-400" /> Categorical Analysis
                  </h3>
                  <div className="h-64">
                    {barData && <Bar data={barData} options={{ maintainAspectRatio: false, scales: { y: { grid: { color: 'rgba(255,255,255,0.1)' } } } }} />}
                  </div>
                </div>
              </div>

              {/* Second Row of Charts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="bg-slate-800/40 p-6 rounded-3xl border border-slate-700/50">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <PieIcon size={20} className="text-indigo-400" /> Distribution
                  </h3>
                  <div className="h-64 flex justify-center">
                    {pieData && <Pie data={pieData} options={{ maintainAspectRatio: false }} />}
                  </div>
                </div>
                <div className="bg-slate-800/40 p-6 rounded-3xl border border-slate-700/50 overflow-hidden">
                   <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <FileText size={20} className="text-indigo-400" /> Dataset Preview
                  </h3>
                  <div className="overflow-x-auto max-h-64 custom-scrollbar">
                    <table className="w-full text-sm text-left">
                      <thead className="text-slate-400 text-xs uppercase bg-slate-900/50 sticky top-0">
                        <tr>
                          {result.summary.columnNames.map(col => (
                            <th key={col} className="px-4 py-3">{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700">
                        {result.preview.map((row, idx) => (
                          <tr key={idx} className="hover:bg-slate-700/30 transition-colors">
                            {result.summary.columnNames.map(col => (
                              <td key={col} className="px-4 py-3 text-slate-300">{row[col]}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Weak Students & Leaderboard */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div className="bg-slate-800/40 p-6 rounded-3xl border border-slate-700/50">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 text-rose-400">
                    <AlertTriangle size={20} /> Weak Student Detection
                  </h3>
                  <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-900/50 text-slate-400 uppercase text-xs">
                        <tr>
                          <th className="px-4 py-3">Student Name</th>
                          <th className="px-4 py-3 text-right">Metric</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700">
                        {result.weakStudents.length > 0 ? result.weakStudents.slice(0, 10).map((student, idx) => (
                           <tr key={idx} className="hover:bg-rose-500/5">
                            <td className="px-4 py-3 text-slate-100 font-medium">{student[Object.keys(student)[0]] || 'Unknown'}</td>
                            <td className="px-4 py-3 text-right">
                              <span className="px-2 py-1 bg-rose-500/20 text-rose-400 rounded-lg text-xs font-bold border border-rose-500/30">Action Needed</span>
                            </td>
                          </tr>
                        )) : (
                          <tr><td colSpan="2" className="px-4 py-8 text-center text-slate-500 italic">No weak students detected based on score patterns.</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-slate-800/40 p-6 rounded-3xl border border-slate-700/50">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2 text-amber-400">
                    <TrendingUp size={20} /> Top Student Leaderboard
                  </h3>
                  <div className="overflow-x-auto custom-scrollbar">
                     <table className="w-full text-sm text-left">
                      <thead className="bg-slate-900/50 text-slate-400 uppercase text-xs">
                        <tr>
                          <th className="px-4 py-3">Rank</th>
                          <th className="px-4 py-3">Name</th>
                          <th className="px-4 py-3 text-right">Score</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700">
                        {result.topStudents.length > 0 ? result.topStudents.map((student, idx) => (
                           <tr key={idx} className="hover:bg-amber-500/5 transition-colors">
                            <td className="px-4 py-3">
                              <div className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold ${idx === 0 ? 'bg-amber-500 text-black' : idx === 1 ? 'bg-slate-400 text-black' : idx === 2 ? 'bg-amber-700 text-white' : 'bg-slate-700 text-slate-300'}`}>
                                {idx + 1}
                              </div>
                            </td>
                            <td className="px-4 py-3 text-slate-200 font-medium">{student[Object.keys(student)[0]] || 'Top student'}</td>
                            <td className="px-4 py-3 text-right text-amber-400 font-bold">Excellent</td>
                          </tr>
                        )) : (
                          <tr><td colSpan="3" className="px-4 py-8 text-center text-slate-500 italic">Upload data to generate leaderboard.</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      
      <style jsx>{`
        .sidebar-gradient {
          background: linear-gradient(180deg, #1e1b4b 0%, #171717 100%);
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }
      `}</style>
    </div>
  );
};

export default DatasetAnalyzer;
