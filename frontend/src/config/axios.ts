import axios from "axios";
import { authStorage } from "./auth";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Adjunta el token en cada request automáticamente
api.interceptors.request.use((config) => {
  const token = authStorage.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
