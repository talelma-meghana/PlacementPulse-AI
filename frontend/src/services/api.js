import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

export const api = axios.create({ baseURL: API_BASE_URL, withCredentials: true });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('placementpulse_access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && original && !original._retry) {
      original._retry = true;
      try {
        const { data } = await api.post('/auth/refresh', {
          refreshToken: localStorage.getItem('placementpulse_refresh_token'),
        });
        localStorage.setItem('placementpulse_access_token', data.data.accessToken);
        localStorage.setItem('placementpulse_refresh_token', data.data.refreshToken);
        original.headers.Authorization = `Bearer ${data.data.accessToken}`;
        return api(original);
      } catch {
        localStorage.removeItem('placementpulse_access_token');
        localStorage.removeItem('placementpulse_refresh_token');
        localStorage.removeItem('placementpulse_user');
      }
    }
    return Promise.reject(error);
  },
);

export const unwrap = (response) => response.data?.data ?? response.data;
