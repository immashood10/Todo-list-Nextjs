import axios from "axios";

// axios instance pointing at the backend, including the API root prefix (`/api/v1`)
const api = axios.create({
  baseURL: (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000") + "/api/v1",
});

// automatically attach token from localStorage when it exists
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;
