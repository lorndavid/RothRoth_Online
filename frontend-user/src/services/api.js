import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/api',
  withCredentials: true,
  timeout: 12000
});

api.interceptors.response.use(
  (response) => response,
  (error) =>
    Promise.reject({
      ...(error.response?.data || {}),
      status: error.response?.status,
      message: error.response?.data?.message || error.message
    })
);
