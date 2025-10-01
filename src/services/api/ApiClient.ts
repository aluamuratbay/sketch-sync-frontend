import axios from "axios";

const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "https://localhost:7010"
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("JwtToken");
  if (token) 
    config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default apiClient;
