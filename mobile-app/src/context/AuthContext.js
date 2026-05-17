import React, { createContext, useState, useEffect } from 'react';
import authService from '../services/authService.js';
import storage from '../utils/storage.js';
import bgLocation from '../services/bgLocation.js';
import { initSocket, getSocket, disconnectSocket } from '../services/socketClient.js';
import { useContext } from 'react';
import { AlertContext } from './AlertContext.js';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showAlert } = useContext(AlertContext);

  useEffect(() => {
    const init = async () => {
      const stored = await storage.getData('user');
      if (stored && stored.token) {
        setUserToken(stored.token);
        setUser(stored.user || null);
        // Do not block app rendering on background permission/task startup.
        Promise.resolve().then(async () => {
          try {
            await bgLocation.startBackgroundLocation();
            const socket = initSocket(stored.token);
            socket.on && socket.on('violation', (payload) => {
              const v = payload.violation || payload;
              showAlert({ title: 'Nearby Violation', body: v.message || 'Possible unsafe mobile usage detected', safetyTips: ['Stop using your phone', 'Move to a safe location'] });
            });
          } catch (err) {
            console.warn('BG start failed', err.message);
          }
        });
      }
      setLoading(false);
    };
    init();
  }, []);

  const login = async (email, password) => {
    const data = await authService.login(email, password);
    setUserToken(data.token);
    setUser({ name: data.name, email: data.email, role: data.role });
    await storage.storeData('user', { token: data.token, user: { name: data.name, email: data.email, role: data.role } });
    try {
      await bgLocation.startBackgroundLocation();
      // init socket for realtime alerts
      const socket = initSocket(data.token);
      // listen for violation events
      socket.on && socket.on('violation', (payload) => {
        const v = payload.violation || payload;
        showAlert({ title: 'Nearby Violation', body: v.message || 'Possible unsafe mobile usage detected', safetyTips: ['Stop using your phone', 'Move to a safe location'] });
      });
    } catch (err) {
      console.warn('BG start failed', err.message);
    }
    return data;
  };

  const logout = async () => {
    setUserToken(null);
    setUser(null);
    await storage.removeData('user');
    try {
      await bgLocation.stopBackgroundLocation();
      disconnectSocket();
    } catch (err) {
      console.warn('BG stop failed', err.message);
    }
  };

  const register = async (name, email, password) => {
    const data = await authService.register(name, email, password);
    return data;
  };

  return (
    <AuthContext.Provider value={{ userToken, user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
