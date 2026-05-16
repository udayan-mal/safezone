import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../constants/colors.js';

const SafetyTipCard = ({ title, body }) => (
  <View style={styles.card}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.body}>{body}</Text>
  </View>
);

const styles = StyleSheet.create({ card: { padding: 12, backgroundColor: colors.surface, borderRadius: 8, marginBottom: 8 }, title: { fontWeight: '700', color: colors.text }, body: { marginTop: 6, color: colors.text } });

export default SafetyTipCard;
