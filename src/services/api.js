import axios from 'axios';

// ✅ API Base URL (from Docker/React env variables)
const API_BASE_URL =
  process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ----------------------
// Auth API
// ----------------------
export const authAPI = {
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// ----------------------
// Todo API
// ----------------------
export const todoAPI = {
  getTodos: async () => {
    const response = await api.get('/todos');
    return response.data;
  },

  createTodo: async (todoData) => {
    const response = await api.post('/todos', todoData);
    return response.data;
  },

  updateTodo: async (id, updates) => {
    const response = await api.put(`/todos/${id}`, updates);
    return response.data;
  },

  deleteTodo: async (id) => {
    const response = await api.delete(`/todos/${id}`);
    return response.data;
  },

  clearCompleted: async () => {
    const response = await api.delete('/todos/completed/clear');
    return response.data;
  },
};

// ----------------------
// Summary API
// ----------------------
export const summaryAPI = {
  generateSummary: async () => {
    const response = await api.post('/summaries/generate');
    return response.data;
  },

  getSummaries: async (page = 1, limit = 10) => {
    const response = await api.get(`/summaries?page=${page}&limit=${limit}`);
    return response.data;
  },

  getTodaySummary: async () => {
    const response = await api.get('/summaries/today');
    return response.data;
  },

  getSummary: async (id) => {
    const response = await api.get(`/summaries/${id}`);
    return response.data;
  },

  deleteSummary: async (id) => {
    const response = await api.delete(`/summaries/${id}`);
    return response.data;
  },
};

export default api;
