import * as TaskManager from 'expo-task-manager';
import * as Location from 'expo-location';
import api from './api.js';
import sensorService from './sensorService.js';
import notificationService from './notificationService.js';
import { haversineDistance } from '../utils/distance.js';

const TASK_NAME = 'BACKGROUND_LOCATION_TASK_SAFEZONE';
let lastAlertTimestamps = {}; // zoneId -> timestamp
const COOLDOWN_MS = 60 * 1000; // 1 minute per zone

export const startBackgroundLocation = async () => {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') throw new Error('Foreground location permission denied');
  const { status: bgStatus } = await Location.requestBackgroundPermissionsAsync();
  if (bgStatus !== 'granted') console.warn('Background location permission not granted');

  sensorService.startAccelerometer(1000);

  await Location.startLocationUpdatesAsync(TASK_NAME, {
    accuracy: Location.Accuracy.Highest,
    timeInterval: 5000,
    distanceInterval: 5,
    showsBackgroundLocationIndicator: true,
    foregroundService: {
      notificationTitle: 'SafeZone active',
      notificationBody: 'Detecting nearby hazard zones',
    },
  });
};

export const stopBackgroundLocation = async () => {
  sensorService.stopAccelerometer();
  await Location.stopLocationUpdatesAsync(TASK_NAME);
};

if (!TaskManager.isTaskDefined(TASK_NAME)) {
  TaskManager.defineTask(TASK_NAME, async ({ data, error }) => {
    if (error) return console.error(error);
    if (!data) return;
    const { locations } = data;
    if (!locations || locations.length === 0) return;
    const loc = locations[0];
    const lat = loc.coords.latitude;
    const lng = loc.coords.longitude;

    // basic movement detection via speed (m/s) or accelerometer magnitude
    const speed = loc.coords.speed || 0; // m/s
    const accelMag = sensorService.getAccelerationMagnitude();
    const isMoving = speed > 1.4 || accelMag > 1.2; // ~1.4 m/s ~ 5 km/h

    try {
      // fetch nearby zones within 2000m
      const res = await api.get(`/zones/nearby?lat=${lat}&lng=${lng}&distance=2000`);
      const zones = res.data || [];

      for (const zone of zones) {
        const zoneCenter = zone.center && zone.center.coordinates ? zone.center.coordinates : null;
        const zoneLat = zoneCenter ? zone.center.coordinates[1] : null;
        const zoneLng = zoneCenter ? zone.center.coordinates[0] : null;
        const distance = zoneCenter ? haversineDistance(lat, lng, zoneLat, zoneLng) : Infinity;
        const inside = distance <= (zone.radius || 0);
        if (inside && isMoving && zone.isActive) {
          const now = Date.now();
          if (!lastAlertTimestamps[zone._id] || now - lastAlertTimestamps[zone._id] > COOLDOWN_MS) {
            lastAlertTimestamps[zone._id] = now;
            // send local notification
            await notificationService.sendLocalNotification({
              title: `Warning — ${zone.name}`,
              body: zone.message || `You are near a ${zone.type}. Avoid using your phone.`,
              data: { zoneId: zone._id },
            });
            // report violation to backend (best-effort)
            try {
              await api.post('/violations', { zoneId: zone._id, lng, lat, message: 'Auto-detected possible unsafe phone usage' });
            } catch (err) {
              console.warn('Violation POST failed:', err.message);
            }
          }
        }
      }
    } catch (err) {
      console.warn('Background location task error:', err.message);
    }
  });
}

export default {
  startBackgroundLocation,
  stopBackgroundLocation,
};
