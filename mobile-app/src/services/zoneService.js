import api from './api.js';

export const getNearbyZones = async (lat, lng, distance = 2000) => {
  const res = await api.get(`/zones/nearby?lat=${lat}&lng=${lng}&distance=${distance}`);
  return res.data;
};

export const getAllZones = async () => {
  const res = await api.get('/zones');
  return res.data;
};

export const getZoneById = async (id) => {
  const res = await api.get(`/zones/${id}`);
  return res.data;
};

export default { getNearbyZones, getAllZones, getZoneById };
