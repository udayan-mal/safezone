import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../constants/colors.js';

const ZoneCard = ({ zone }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{zone.name}</Text>
      <Text style={styles.meta}>{zone.type} • Risk: {zone.riskLevel}</Text>
      <Text style={styles.message}>{zone.message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { padding: 12, backgroundColor: colors.surface, borderRadius: 8, marginBottom: 8 },
  name: { fontWeight: '700', fontSize: 16, color: colors.text },
  meta: { color: colors.muted, marginBottom: 6 },
  message: { color: colors.text },
});

export default ZoneCard;
