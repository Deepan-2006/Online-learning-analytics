import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PlatformAnalysis from './pages/PlatformAnalysis';
import CourseAnalysis from './pages/CourseAnalysis';
import StudentPerformance from './pages/StudentPerformance';
import WeakStudents from './pages/WeakStudents';
import Visualizations from './pages/Visualizations';
import DatasetAnalyzer from './pages/DatasetAnalyzer';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/platforms" element={<PlatformAnalysis />} />
        <Route path="/courses" element={<CourseAnalysis />} />
        <Route path="/students" element={<StudentPerformance />} />
        <Route path="/weak-students" element={<WeakStudents />} />
        <Route path="/visualizations" element={<Visualizations />} />
        <Route path="/dataset-analyzer" element={<DatasetAnalyzer />} />
      </Routes>
    </Router>
  );
}

export default App;
