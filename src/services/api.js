import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "https://fashion-store-backend-w9b2.onrender.com/";
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

export const productsAPI = {
  getAll: () => api.get("/products"),
  getById: (id) => api.get(`/products/${id}`),
  create: (data) => api.post("/products", data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
};
export const categoriesAPI = { getAll: () => api.get("/categories") };
export const ordersAPI = {
  getAll: (email) => api.get("/orders", { params: email ? { userEmail: email } : {} }),
  create: (data) => api.post("/orders", data),
};
export const authAPI = {
  getUsers: () => api.get("/users"),
  register: (data) => api.post("/users", data),
};
export const cartAPI = {
  getByUser: (email) => api.get("/carts", { params: { userEmail: email } }),
  add: (data) => api.post("/carts", data),
  update: (id, data) => api.patch(`/carts/${id}`, data),
  remove: (id) => api.delete(`/carts/${id}`),
};
export const wishlistAPI = {
  getByUser: (email) => api.get("/wishlists", { params: { userEmail: email } }),
  add: (data) => api.post("/wishlists", data),
  remove: (id) => api.delete(`/wishlists/${id}`),
};
export default api;
