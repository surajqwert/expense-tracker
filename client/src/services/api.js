import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export const getExpenses = (params) => api.get('/expenses', { params }).then((r) => r.data);
export const createExpense = (data) => api.post('/expenses', data).then((r) => r.data);
export const updateExpense = (id, data) => api.put(`/expenses/${id}`, data).then((r) => r.data);
export const deleteExpense = (id) => api.delete(`/expenses/${id}`).then((r) => r.data);
export const getSummary = () => api.get('/expenses/summary').then((r) => r.data);

export const getErrorMessages = (err) => {
  const data = err.response?.data;
  if (data?.errors?.length) return data.errors;
  if (data?.message) return [data.message];
  return ['Cannot reach the server. Is the backend running?'];
};
