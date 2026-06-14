import axios from "axios";

const TOKEN_KEY = "bank_app_token";

export const api = axios.create({
  baseURL: "https://api.example.com", // сюда потом подставишь свой бэкенд
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
