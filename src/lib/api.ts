import axios from "axios";
import { API_CONFIG } from "./constants";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || `${API_CONFIG.BASE_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: API_CONFIG.TIMEOUT,
});

// Interceptor para agregar JWT
api.interceptors.request.use((config) => {
  // En el cliente, leemos la cookie
  if (typeof window !== "undefined") {
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("accessToken="))
      ?.split("=")[1];

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Interceptor para manejar errores 401/403
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.location.href = "/login";
    }
    if (error.response?.status === 403) {
      // Mostrar página de forbidden
      console.error("Acceso denegado");
    }
    return Promise.reject(error);
  },
);

export default api;
