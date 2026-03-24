import axios from "axios";

const api = axios.create({
      baseURL: "/api/m/v1",
});

api.interceptors.request.use((config) => {
      const token = localStorage.getItem("_token");

      config.headers.set("Authorization", `Bearer ${token}`);
      return config;
});

api.interceptors.response.use(
      (res) => {
            return res;
      },
      (error) => {
            if (error?.response?.status === 401) {
                  // normalize token key handling
                  localStorage.removeItem("_token");
                  window.location.replace("/");
                  console.error("Unauthorized");
            }
            return Promise.reject(error);
      },
);

export default api;
