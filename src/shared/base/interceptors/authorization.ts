import { environmentDev } from "@assets/environments/environment";
import axios from "axios";

const api = axios.create({
  baseURL: environmentDev.apiUrl,
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (!config.headers) {
    config.headers = {} as any;
  }

  config.headers.Authorization = `Bearer ${token || environmentDev.JWT}`;

  return config;
});

export default api;
