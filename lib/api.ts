import { useAuthStore } from "@/store/useAuthStore";
import axios, { InternalAxiosRequestConfig } from "axios";

export const baseApiUrl = process.env.NEXT_PUBLIC_API_URL as string;

const api = axios.create({
  baseURL: baseApiUrl,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const token = useAuthStore.getState().token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // if (error.response?.status === 401) {
    //   router.replace("/login");
    // }
    return Promise.reject(error);
  }
);

export default api;
