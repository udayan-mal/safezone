import { io } from 'socket.io-client';
import Constants from 'expo-constants';

const inferSocketUrl = () => {
  const envUrl = process.env.SOCKET_URL;
  if (envUrl) return envUrl;

  const hostUri =
    Constants?.expoConfig?.hostUri ||
    Constants?.manifest?.debuggerHost ||
    '';

  if (hostUri) {
    const host = hostUri.split(':')[0];
    return `http://${host}:5000`;
  }

  return 'http://localhost:5000';
};

const SOCKET_URL = inferSocketUrl();

let socket;

export const initSocket = (token) => {
  socket = io(SOCKET_URL, {
    auth: { token },
    transports: ['websocket'],
  });
  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) socket.disconnect();
};
