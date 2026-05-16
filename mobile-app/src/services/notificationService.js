import * as Notifications from 'expo-notifications';
import { Vibration } from 'react-native';

export const requestPermissions = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
};

export const sendLocalNotification = async ({ title, body, data = {} }) => {
  try {
    await Notifications.scheduleNotificationAsync({
      content: { title, body, data },
      trigger: null,
    });
    Vibration.vibrate(500);
  } catch (err) {
    console.warn('Notification failed', err.message);
  }
};

export default { requestPermissions, sendLocalNotification };
