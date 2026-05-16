import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext.js';
import reportService from '../services/reportService.js';

const ReportScreen = () => {
  const { userToken } = useContext(AuthContext);
  const [type, setType] = useState('unsafe_usage');
  const [description, setDescription] = useState('');

  const submitReport = async () => {
    try {
      await reportService.createReport(userToken, { type, description, latitude: 0, longitude: 0 });
      alert('Report submitted');
      setDescription('');
    } catch (err) {
      alert('Report failed: ' + err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Report Unsafe Usage / Suggest Zone</Text>
      <TextInput placeholder="Description" value={description} onChangeText={setDescription} style={styles.input} />
      <Button title="Submit Report" onPress={submitReport} />
    </View>
  );
};

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 }, title: { fontSize: 18, marginBottom: 8 }, input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 8 } });

export default ReportScreen;
