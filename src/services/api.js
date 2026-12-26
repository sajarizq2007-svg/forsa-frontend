import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://forsa-backend-9xa7.onrender.com/api',
  headers: {
    Accept: 'application/json',
  },
  timeout: 10000, // مهلة 10 ثواني
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('forsa_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;