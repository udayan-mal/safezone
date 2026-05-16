import axios from 'axios';
import Constants from 'expo-constants';

const inferApiBase = () => {
  const envBase = process.env.API_BASE_URL;
  if (envBase) return envBase;

  const hostUri =
    Constants?.expoConfig?.hostUri ||
    Constants?.manifest?.debuggerHost ||
    '';

  if (hostUri) {
    const host = hostUri.split(':')[0];
    return `http://${host}:5000/api`;
  }

  return 'http://localhost:5000/api';
};

const API_BASE = inferApiBase();

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

export default api;
