import axios from "axios";
import { getToken } from "../auth/jwtAuth";

const http = axios.create({
  baseURL: "http://localhost:5000",
});

http.interceptors.request.use(
  async (config) => {
    const accessToken = getToken();
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    } else if (config.headers?.Authorization) {
      delete config.headers.Authorization;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default http;