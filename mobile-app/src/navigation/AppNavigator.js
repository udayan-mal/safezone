import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthContext } from '../context/AuthContext.js';
import SplashScreen from '../screens/SplashScreen.js';
import LoginScreen from '../screens/LoginScreen.js';
import RegisterScreen from '../screens/RegisterScreen.js';
import HomeScreen from '../screens/HomeScreen.js';
import MapScreen from '../screens/MapScreen.js';
import ZoneDetailsScreen from '../screens/ZoneDetailsScreen.js';
import SafetyTipsScreen from '../screens/SafetyTipsScreen.js';
import ReportScreen from '../screens/ReportScreen.js';
import ProfileScreen from '../screens/ProfileScreen.js';
import ScoreScreen from '../screens/ScoreScreen.js';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const { userToken, loading } = useContext(AuthContext);

  if (loading) return <SplashScreen />;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {userToken == null ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Score" component={ScoreScreen} />
            <Stack.Screen name="Map" component={MapScreen} />
            <Stack.Screen name="ZoneDetails" component={ZoneDetailsScreen} />
            <Stack.Screen name="SafetyTips" component={SafetyTipsScreen} />
            <Stack.Screen name="Report" component={ReportScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
