import axios from "axios";

// The frontend NEVER talks to a microservice port directly.
// Every request goes through the API Gateway.
const GATEWAY_BASE_URL = process.env.REACT_APP_GATEWAY_URL || "http://localhost:8080";

const axiosInstance = axios.create({
  baseURL: GATEWAY_BASE_URL,
});

axiosInstance.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("agriconnect_access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      sessionStorage.removeItem("agriconnect_access_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
