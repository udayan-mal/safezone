import React from 'react';
import 'react-native-gesture-handler';
import { AuthProvider } from './src/context/AuthContext.js';
import AppNavigator from './src/navigation/AppNavigator.js';
import * as Notifications from 'expo-notifications';
import { AlertProvider } from './src/context/AlertContext.js';
import DangerOverlay from './src/components/DangerOverlay.jsx';

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldPlaySound: true, shouldShowAlert: true, shouldSetBadge: false }),
});

export default function App() {
  return (
    <AlertProvider>
      <AuthProvider>
        <AppNavigator />
        <DangerOverlay />
      </AuthProvider>
    </AlertProvider>
  );
}
