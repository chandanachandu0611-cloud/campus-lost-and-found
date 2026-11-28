import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export async function fetchItems(filters = {}) {
  const params = {};
  if (filters.search?.trim()) params.search = filters.search.trim();
  if (filters.type && filters.type !== 'All') params.type = filters.type;
  if (filters.category && filters.category !== 'All') {
    params.category = filters.category;
  }
  if (filters.status && filters.status !== 'All') params.status = filters.status;

  const { data } = await apiClient.get('/items', { params });
  return data;
}

export async function fetchItemStats() {
  const { data } = await apiClient.get('/items/stats');
  return data;
}

export async function createItem(payload) {
  const { data } = await apiClient.post('/items', payload);
  return data;
}

export async function updateItem(id, payload) {
  const { data } = await apiClient.put(`/items/${id}`, payload);
  return data;
}

export async function deleteItem(id) {
  const { data } = await apiClient.delete(`/items/${id}`);
  return data;
}

export function getErrorMessage(error, fallback = 'Something went wrong.') {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }
  if (error?.message) {
    return error.message;
  }
  return fallback;
}
