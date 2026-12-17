import axios from 'axios';

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    (import.meta.env.PROD ? 'https://portfolio-mohamedfaik.onrender.com/api' : 'http://localhost:5000/api'),
  timeout: 20000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
    }

    const isTimeout = error.code === 'ECONNABORTED';
    const isNetworkError = !error.response && error.message === 'Network Error';
    const config = error.config;

    if ((isTimeout || isNetworkError) && config && !config.__isRetry) {
      config.__isRetry = true;
      config.timeout = 40000;
      try {
        return await api(config);
      } catch (retryError) {
        return Promise.reject(retryError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
