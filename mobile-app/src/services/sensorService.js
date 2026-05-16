import { Accelerometer } from 'expo-sensors';

let accelData = { x: 0, y: 0, z: 0 };
let subscription = null;

export const startAccelerometer = (updateIntervalMs = 500) => {
  Accelerometer.setUpdateInterval(updateIntervalMs);
  subscription = Accelerometer.addListener((data) => {
    accelData = data;
  });
};

export const stopAccelerometer = () => {
  if (subscription) subscription.remove();
  subscription = null;
};

export const getAccelerationMagnitude = () => {
  const { x, y, z } = accelData;
  return Math.sqrt(x * x + y * y + z * z);
};

export default {
  startAccelerometer,
  stopAccelerometer,
  getAccelerationMagnitude,
};
