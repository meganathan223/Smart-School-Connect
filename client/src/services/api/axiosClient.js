import axios from "axios";

// Create one reusable Axios instance
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",

  // Allow the browser to send and receive cookies
  withCredentials: true,

  // Default request format
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosClient;
