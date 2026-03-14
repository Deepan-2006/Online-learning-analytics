import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getOverview = () => api.get('/overview');
export const getPlatforms = () => api.get('/platforms');
export const getPopularCourses = () => api.get('/courses/popular');
export const getTopStudents = () => api.get('/students/top');
export const getWeakStudents = () => api.get('/students/weak');
export const getPrediction = (studentId) => api.get(`/predict/dropout?student_id=${studentId}`);
export const getRecommendations = (studentId) => api.get(`/recommend/courses?student_id=${studentId}`);

export default api;
