import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import zoneService from '../services/zoneService.js';

const { width, height } = Dimensions.get('window');

const MapScreen = () => {
  const [region, setRegion] = useState({
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });
  const [zones, setZones] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const z = await zoneService.getAllZones();
        setZones(z);
      } catch (err) {
        console.warn('Load zones failed', err.message);
      }
    };
    load();
  }, []);

  return (
    <View style={styles.container}>
      <MapView style={styles.map} region={region} onRegionChangeComplete={setRegion}>
        {zones.map((z) => {
          const coords = z.center && z.center.coordinates ? { latitude: z.center.coordinates[1], longitude: z.center.coordinates[0] } : null;
          if (!coords) return null;
          return (
            <Marker key={z._id} coordinate={coords} title={z.name} description={z.message} />
          );
        })}
        {zones.map((z) => {
          const coords = z.center && z.center.coordinates ? { latitude: z.center.coordinates[1], longitude: z.center.coordinates[0] } : null;
          if (!coords) return null;
          return <Circle key={`c-${z._id}`} center={coords} radius={z.radius || 50} fillColor={z.riskLevel === 'high' ? 'rgba(255,0,0,0.2)' : z.riskLevel === 'medium' ? 'rgba(255,165,0,0.2)' : 'rgba(0,255,0,0.2)'} strokeColor={'rgba(0,0,0,0.2)'} />;
        })}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width, height },
});

export default MapScreen;
