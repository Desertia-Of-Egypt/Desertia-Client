import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

export const fetchDestinations = async () => {
  const res = await api.get('/api/destinations');
  return res.data.data;
};

export const fetchExperiences = async () => {
  const res = await api.get('/api/experiences');
  return res.data.data;
};

export const fetchGems = async () => {
  const res = await api.get('/api/gems');
  return res.data.data;
};

export const fetchNights = async () => {
  const res = await api.get('/api/nights');
  return res.data.data;
};

export const fetchWhyUs = async () => {
  const res = await api.get('/api/why-us');
  return res.data.data;
};

export default api;
