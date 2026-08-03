// api.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://render-backend-gn3f.onrender.com",
  withCredentials: true
});

export default api;
