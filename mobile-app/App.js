import React from 'react';
import 'react-native-gesture-handler';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { AuthProvider } from './src/context/AuthContext.js';
import AppNavigator from './src/navigation/AppNavigator.js';
import * as Notifications from 'expo-notifications';
import { AlertProvider } from './src/context/AlertContext.js';
import DangerOverlay from './src/components/DangerOverlay.jsx';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    console.error('App crash caught by boundary:', error);
  }

  render() {
    if (this.state.error) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>SafeZone crashed while starting</Text>
          <ScrollView style={styles.errorBox}>
            <Text style={styles.errorText}>{String(this.state.error?.message || this.state.error)}</Text>
          </ScrollView>
        </View>
      );
    }
    return this.props.children;
  }
}

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldPlaySound: true, shouldShowAlert: true, shouldSetBadge: false }),
});

export default function App() {
  return (
    <AppErrorBoundary>
      <AlertProvider>
        <AuthProvider>
          <AppNavigator />
          <DangerOverlay />
        </AuthProvider>
      </AlertProvider>
    </AppErrorBoundary>
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    backgroundColor: '#111',
    padding: 18,
    justifyContent: 'center',
  },
  errorTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  errorBox: {
    maxHeight: 280,
    backgroundColor: '#1e1e1e',
    borderRadius: 8,
    padding: 12,
  },
  errorText: {
    color: '#ff9f9f',
    fontSize: 14,
  },
});
