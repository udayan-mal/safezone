import React, { useState, useRef, useEffect, useContext } from 'react';
import { View, Text, Button, StyleSheet, Animated } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';
import colors from '../constants/colors.js';
import api from '../services/api.js';
import { AuthContext } from '../context/AuthContext.js';

const ScoreScreen = () => {
  const [scoreData, setScoreData] = useState({ score: 0, streak: 0 });
  const confettiRef = useRef(null);
  const circleAnim = useRef(new Animated.Value(0)).current;
  const { userToken } = useContext(AuthContext);

  const loadScore = async () => {
    try {
      const res = await api.get('/score/my', { headers: { Authorization: `Bearer ${userToken}` } });
      setScoreData(res.data);
      Animated.timing(circleAnim, { toValue: Math.min(1, (res.data.score || 0) / 100), duration: 800, useNativeDriver: false }).start();
    } catch (err) {
      console.warn('Load score failed', err.message);
    }
  };

  useEffect(() => {
    loadScore();
  }, []);

  const celebrate = async () => {
    try {
      const res = await api.post('/score/increment', { points: 5 }, { headers: { Authorization: `Bearer ${userToken}` } });
      setScoreData(res.data);
      confettiRef.current && confettiRef.current.start();
      Animated.sequence([
        Animated.timing(circleAnim, { toValue: Math.min(1, res.data.score / 100), duration: 600, useNativeDriver: false }),
      ]).start();
    } catch (err) {
      console.warn('Increment failed', err.message);
    }
  };

  const progress = circleAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Citizen Safety Score</Text>
      <View style={styles.scoreCard}>
        <Text style={styles.score}>{scoreData.score}</Text>
        <Text style={styles.subtitle}>Streak: {scoreData.streak} days</Text>
      </View>
      <View style={{ height: 12 }} />
      <Button title="Celebrate Safe Trip (+5)" onPress={celebrate} color={colors.primary} />
      <ConfettiCannon count={120} origin={{ x: -10, y: 0 }} autoStart={false} ref={confettiRef} fadeOut />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, alignItems: 'center' },
  title: { fontSize: 20, fontWeight: '800', marginTop: 8 },
  scoreCard: { marginTop: 24, width: 220, height: 220, borderRadius: 110, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', elevation: 4 },
  score: { fontSize: 48, fontWeight: '900', color: colors.primary },
  subtitle: { marginTop: 6, color: colors.muted }
});

export default ScoreScreen;
