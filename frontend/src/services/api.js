import axios from 'axios';

/**
 * Central Axios instance for communicating with the Express backend.
 */
const api = axios.create({
  // Use Vite's same-origin proxy in development; deployments can set VITE_API_URL.
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatically attach the JWT token (if logged in) to every outgoing request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('lb_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Helper to turn Axios errors into clean, user-friendly messages
export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }
  if (error?.message === 'Network Error') {
    return 'Cannot reach the server. Please make sure the backend is running.';
  }
  return fallback;
}

export default api;
