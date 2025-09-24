import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true
});

// Interceptor: agrega token a todas las requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


// import axios from "axios";

// export const api = axios.create({
//   baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
//   timeout: 12000,
// });

// api.interceptors.request.use((config) => {
//   const t = localStorage.getItem("token");
//   if (t) config.headers.Authorization = `Bearer ${t}`;
//   return config;
// });


