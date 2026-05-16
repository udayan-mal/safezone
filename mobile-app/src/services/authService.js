import api from './api.js';

export const register = async (name, email, password) => {
  const res = await api.post('/auth/register', { name, email, password });
  return res.data;
};

export const login = async (email, password) => {
  const res = await api.post('/auth/login', { email, password });
  return res.data;
};

export const getProfile = async (token) => {
  const res = await api.get('/auth/profile', { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
};

export default { register, login, getProfile };
