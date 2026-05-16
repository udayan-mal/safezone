import api from './api.js';

export const createReport = async (token, report) => {
  const res = await api.post('/reports', report, { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
};

export default { createReport };
