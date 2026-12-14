import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

export const getTransactions = params => api.get("/transactions", { params });
export const getSummary = () => api.get("/transactions/summary");
export const createTransaction = data => api.post("/transactions", data);
export const updateTransaction = (id, data) => api.put(`/transactions/${id}`, data);
export const deleteTransaction = id => api.delete(`/transactions/${id}`);

export default api;