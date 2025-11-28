import axios from "axios";

const API = "http://localhost:8000/api/v1/tasks";

export const getTasks = (token) =>
  axios.get(API, { headers: { Authorization: `Bearer ${token}` } });

export const createTask = (data, token) =>
  axios.post(API, data, { headers: { Authorization: `Bearer ${token}` } });

export const updateTask = (id, data, token) =>
  axios.put(`${API}/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });

export const deleteTask = (id, token) =>
  axios.delete(`${API}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
