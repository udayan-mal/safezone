import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const tips = [
  { id: 1, title: 'Railway Safety', body: 'Do not walk on tracks. Stay behind barriers.' },
  { id: 2, title: 'Road Safety', body: 'Look up while crossing the road; avoid headphones.' },
  { id: 3, title: 'No-phone zones', body: 'Follow signage and stop using phone in restricted areas.' },
];

const SafetyTipsScreen = () => (
  <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
    {tips.map((t) => (
      <View key={t.id} style={styles.card}>
        <Text style={styles.title}>{t.title}</Text>
        <Text>{t.body}</Text>
      </View>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({ container: { flex: 1 }, card: { marginBottom: 12, padding: 12, backgroundColor: '#fff', borderRadius: 6 }, title: { fontWeight: '700', marginBottom: 6 } });

export default SafetyTipsScreen;
