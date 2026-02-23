import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
});

// Grocery items
export const getItems = (category) =>
  API.get('/items', { params: category ? { category } : {} });
export const searchItems = (query) =>
  API.get('/items/search', { params: { q: query } });
export const addCustomItem = (data) =>
  API.post('/items/custom', data);

// To-Buy list
export const getToBuyList = () => API.get('/tobuy');
export const addToBuy = (groceryItemId, quantity = 1, notes = '') =>
  API.post('/tobuy', { groceryItemId, quantity, notes });
export const updateToBuyItem = (id, data) =>
  API.put(`/tobuy/${id}`, data);
export const removeToBuyItem = (id) =>
  API.delete(`/tobuy/${id}`);
