// frontend/src/services/api.js
import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const login = async (username, password) => {
  const res = await axios.post(`${API_URL}/login`, { username, password });
  return res.data; // contient token
};

export const getTaches = async (token) => {
  const res = await axios.get(`${API_URL}/taches`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const addTache = async (tache, token) => {
  const res = await axios.post(`${API_URL}/taches`, tache, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const updateTache = async (id, tache, token) => {
  const res = await axios.put(`${API_URL}/taches/${id}`, tache, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const deleteTache = async (id, token) => {
  const res = await axios.delete(`${API_URL}/taches/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
