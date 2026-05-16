import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Safe Mobile Guard</Text>
      <Button title="Map" onPress={() => navigation.navigate('Map')} />
      <View style={{ height: 8 }} />
      <Button title="Safety Tips" onPress={() => navigation.navigate('SafetyTips')} />
      <View style={{ height: 8 }} />
      <Button title="Report" onPress={() => navigation.navigate('Report')} />
      <View style={{ height: 8 }} />
      <Button title="Score" onPress={() => navigation.navigate('Score')} />
      <View style={{ height: 8 }} />
      <Button title="Profile" onPress={() => navigation.navigate('Profile')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 20, textAlign: 'center', marginBottom: 16 },
});

export default HomeScreen;
