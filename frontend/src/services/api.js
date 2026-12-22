import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const projectsApi = {
  getAll: () => api.get('/projects').then((res) => res.data),
  getById: (id) => api.get(`/projects/${id}`).then((res) => res.data),
  create: (payload) => api.post('/projects', payload).then((res) => res.data),
  update: (id, payload) => api.put(`/projects/${id}`, payload).then((res) => res.data),
  remove: (id) => api.delete(`/projects/${id}`).then((res) => res.data),
};

export const dashboardApi = {
  getSummary: () => api.get('/dashboard').then((res) => res.data),
};

export const notificationsApi = {
  getAll: () => api.get('/notifications').then((res) => res.data),
  markAsRead: (id) => api.put(`/notifications/${id}/read`).then((res) => res.data),
};

export default api;
