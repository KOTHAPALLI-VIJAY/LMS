import axios from 'axios';

const API_BASE = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data)
};

export const courseAPI = {
  getAll: (userId) => api.get(`/courses${userId ? '?userId=' + userId : ''}`)
};

export const progressAPI = {
  enroll: (userId, courseId) => api.post(`/progress/enroll/${userId}/${courseId}`),
  update: (userId, courseId, data) => api.put(`/progress/update/${userId}/${courseId}`, data)
};

export const certificateAPI = {
  generate: (userId, courseId) => api.post(`/certificate/generate/${userId}/${courseId}`),
  // Certificates are fetched by student NAME (as per the backend CertificateService)
  getUserCertificates: (name) => api.get(`/certificate/user/${encodeURIComponent(name)}`)
};

export default api;
