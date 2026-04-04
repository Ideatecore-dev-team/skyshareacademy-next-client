import axios from 'axios';

const skyshareApi = axios.create({
  // baseURL: 'http://localhost:3000',
  // headers: { Authorization: `${localStorage.getItem('authorization')}` },
  baseURL: 'https://api.skyshareacademy.id'
});
skyshareApi.interceptors.request.use(
  (config) => {
    // Only access localStorage on the client
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('authorization');
      if (token) {
        config.headers['Authorization'] = token;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Optional: Add request/response interceptors here if needed

export default skyshareApi;