import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getTopStudents } from '../utils/api';
import { Trophy, Star, Clock, BookOpen } from 'lucide-react';

const StudentPerformance = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    getTopStudents().then(res => setStudents(res.data));
  }, []);

  return (
    <Layout title="Top Performing Students">
      {/* Podiums for Top 3 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 items-end max-w-5xl mx-auto">
        {/* Silver - 2nd */}
        {students[1] && (
          <div className="flex flex-col items-center order-2 md:order-1">
            <div className="relative mb-4">
              <div className="w-24 h-24 rounded-full border-4 border-slate-300 overflow-hidden bg-white flex items-center justify-center text-3xl font-bold text-slate-400">
                {students[1]['Student Name'][0]}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-slate-400 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold border-4 border-white">2</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 w-full text-center">
              <h3 className="font-bold text-slate-800">{students[1]['Student Name']}</h3>
              <p className="text-sm text-slate-500 mb-4">{students[1]['Platform Name']}</p>
              <div className="text-indigo-600 font-black text-2xl">{students[1]['Quiz Score']}%</div>
            </div>
          </div>
        )}

        {/* Gold - 1st */}
        {students[0] && (
          <div className="flex flex-col items-center order-1 md:order-2">
             <Trophy className="text-yellow-500 mb-2" size={48} />
            <div className="relative mb-4">
              <div className="w-32 h-32 rounded-full border-4 border-yellow-400 overflow-hidden bg-white flex items-center justify-center text-4xl font-bold text-yellow-500 shadow-xl">
                {students[0]['Student Name'][0]}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold border-4 border-white">1</div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-yellow-100 w-full text-center scale-110 mb-4 transform">
              <h3 className="font-bold text-lg text-slate-800">{students[0]['Student Name']}</h3>
              <p className="text-sm text-slate-500 mb-4">{students[0]['Platform Name']}</p>
              <div className="text-indigo-600 font-black text-3xl">{students[0]['Quiz Score']}%</div>
            </div>
          </div>
        )}

        {/* Bronze - 3rd */}
        {students[2] && (
          <div className="flex flex-col items-center order-3">
            <div className="relative mb-4">
              <div className="w-24 h-24 rounded-full border-4 border-amber-600 overflow-hidden bg-white flex items-center justify-center text-3xl font-bold text-amber-700">
                {students[2]['Student Name'][0]}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-amber-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold border-4 border-white">3</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 w-full text-center">
              <h3 className="font-bold text-slate-800">{students[2]['Student Name']}</h3>
              <p className="text-sm text-slate-500 mb-4">{students[2]['Platform Name']}</p>
              <div className="text-indigo-600 font-black text-2xl">{students[2]['Quiz Score']}%</div>
            </div>
          </div>
        )}
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden max-w-5xl mx-auto">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-800">Top 10 Performers</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-bold">
              <tr>
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Platform</th>
                <th className="px-6 py-4">Course</th>
                <th className="px-6 py-4">Learning Hours</th>
                <th className="px-6 py-4">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((s, idx) => (
                <tr key={idx} className={`hover:bg-slate-50 transition-colors ${idx < 3 ? 'bg-indigo-50/20' : ''}`}>
                  <td className="px-6 py-4">
                    <span className={`font-bold ${idx < 3 ? 'text-indigo-600' : 'text-slate-400'}`}>#{idx + 1}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs ring-2 ring-white">
                        {s['Student Name'][0]}
                      </div>
                      <span className="font-bold text-slate-700">{s['Student Name']}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{s['Platform Name']}</td>
                  <td className="px-6 py-4 text-slate-600 text-sm max-w-xs truncate">{s['Course Enrolled']}</td>
                  <td className="px-6 py-4 text-slate-600 font-medium">
                    <div className="flex items-center gap-1">
                      <Clock size={14} className="text-slate-400" />
                      {s['Learning Hours']}h
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm">
                      {s['Quiz Score']}%
                    </div>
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

export default StudentPerformance;
