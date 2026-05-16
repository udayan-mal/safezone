import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ZoneDetailsScreen = ({ route }) => {
  const { zone } = route.params || {};
  if (!zone) return <View style={styles.container}><Text>No zone data</Text></View>;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{zone.name}</Text>
      <Text>Type: {zone.type}</Text>
      <Text>Risk: {zone.riskLevel}</Text>
      <Text>Message: {zone.message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 }, title: { fontSize: 20, fontWeight: '700' } });

export default ZoneDetailsScreen;
