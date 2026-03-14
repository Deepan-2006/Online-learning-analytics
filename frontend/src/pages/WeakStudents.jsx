import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getWeakStudents, getPrediction, getRecommendations } from '../utils/api';
import { AlertCircle, UserX, Ghost, Zap, Search, HelpCircle } from 'lucide-react';

const WeakStudents = () => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getWeakStudents().then(res => setStudents(res.data));
  }, []);

  const analyzeStudent = async (studentId) => {
    setLoading(true);
    try {
      const predRes = await getPrediction(studentId);
      const recRes = await getRecommendations(studentId);
      setPrediction(predRes.data);
      setRecs(recRes.data);
      const student = students.find(s => s['Student ID'] === studentId);
      setSelectedStudent(student);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Weak Student Detection">
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        <div className="xl:col-span-3 space-y-6">
          <div className="bg-red-500/5 p-6 rounded-2xl border border-red-500/20 shadow-sm flex items-start gap-4">
            <div className="bg-red-500/10 p-3 rounded-xl text-red-500">
               <AlertCircle size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Attention Required</h2>
              <p className="text-white/50 mt-1">We've identified {students.length} students who are falling below the performance threshold. Click on a student to run AI Dropout Prediction.</p>
            </div>
          </div>

          <div className="bg-brand-surface rounded-2xl shadow-sm border border-white/5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white/5 text-white/40 uppercase text-[10px] font-black tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Platform</th>
                    <th className="px-6 py-4">Course</th>
                    <th className="px-6 py-4">Score</th>
                    <th className="px-6 py-4">Issue</th>
                    <th className="px-6 py-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {students.map((s, idx) => (
                    <tr key={idx} className={`hover:bg-white/5 transition-colors ${selectedStudent?.['Student ID'] === s['Student ID'] ? 'bg-indigo-500/5' : ''}`}>
                      <td className="px-6 py-4 font-bold text-white">{s['Student Name']}</td>
                      <td className="px-6 py-4 text-white/50 text-sm">{s['Platform Name']}</td>
                      <td className="px-6 py-4 text-white/50 text-sm truncate max-w-[150px]">{s['Course Enrolled']}</td>
                      <td className="px-6 py-4">
                         <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-widest ${s['Quiz Score'] < 30 ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'}`}>
                           {s['Quiz Score']}%
                         </span>
                      </td>
                      <td className="px-6 py-4 text-red-400 text-[10px] font-black uppercase tracking-widest opacity-80">
                        {s['Weakness Reason']}
                      </td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => analyzeStudent(s['Student ID'])}
                          className="bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20"
                        >
                          Predict Risk
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar Analysis Panel */}
        <div className="xl:col-span-1">
          <div className="bg-brand-surface p-6 rounded-2xl border border-white/5 shadow-xl sticky top-24">
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
               <Zap className="text-indigo-400" size={20} />
               AI Student Analysis
            </h2>

            {loading ? (
              <div className="h-64 flex flex-col items-center justify-center text-white/20 gap-4">
                <div className="w-10 h-10 border-4 border-indigo-500/10 border-t-indigo-500 rounded-full animate-spin"></div>
                <p className="text-[10px] uppercase font-black tracking-widest">Processing Data...</p>
              </div>
            ) : selectedStudent ? (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div>
                  <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest mb-1">Target Learner</p>
                  <p className="font-bold text-white text-lg">{selectedStudent['Student Name']}</p>
                  <p className="text-xs text-white/40">{selectedStudent['Platform Name']}</p>
                </div>

                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                     <span className="text-xs font-bold text-white/70">Dropout Risk</span>
                     <span className={`text-xs font-black uppercase tracking-widest ${prediction?.risk_level === 'High' ? 'text-red-400' : 'text-orange-400'}`}>{prediction?.risk_level}</span>
                  </div>
                  <div className="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-1000 ${prediction?.risk_level === 'High' ? 'bg-red-500' : 'bg-orange-500'}`}
                      style={{width: `${prediction?.dropout_probability}%`}}
                    ></div>
                  </div>
                  <p className="text-[10px] text-white/20 mt-2 font-medium italic">*Engagement-weighted probability</p>
                </div>

                <div>
                   <p className="text-[10px] text-white/30 uppercase font-black tracking-widest mb-3">Recover Recommendations</p>
                   <div className="space-y-2">
                     {recs.map((rec, i) => (
                       <div key={i} className="p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-lg text-[10px]">
                         <p className="font-bold text-indigo-400 mb-1">{rec['Course Name']}</p>
                         <p className="text-white/40 font-medium">Platform: {rec['Platform']}</p>
                       </div>
                     ))}
                   </div>
                   <button className="w-full mt-6 py-2.5 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20">
                     Deploy Intervention
                   </button>
                </div>
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-white/20 text-center gap-4">
                <HelpCircle size={48} className="opacity-10" />
                <p className="text-xs font-medium px-4">Select a target student to run predictive analysis and generate recovery pathways.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default WeakStudents;
