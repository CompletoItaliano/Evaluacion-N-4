import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


export const mesaService = {
  getAll: () => api.get('/mesas/'),
  getById: (id) => api.get(`/mesas/${id}/`),
  create: (data) => api.post('/mesas/', data),
  update: (id, data) => api.put(`/mesas/${id}/`, data),
  delete: (id) => api.delete(`/mesas/${id}/`),
};


export const reservaService = {
  getAll: () => api.get('/reservas/'),
  getById: (id) => api.get(`/reservas/${id}/`),
  create: (data) => api.post('/reservas/', data),
  update: (id, data) => api.put(`/reservas/${id}/`, data),
  delete: (id) => api.delete(`/reservas/${id}/`),
};

export default api;