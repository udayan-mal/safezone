import React, { useContext, useEffect, useRef, useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView, Vibration, Animated, Easing } from 'react-native';
import { AlertContext } from '../context/AlertContext.js';
import notificationService from '../services/notificationService.js';
import colors from '../constants/colors.js';
import * as Notifications from 'expo-notifications';
import { Audio } from 'expo-av';

const DangerOverlay = () => {
  const { alert, hideAlert } = useContext(AlertContext);
  const [sound, setSound] = useState(null);
  const pulse = useRef(new Animated.Value(1)).current;
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let mounted = true;
    const playAlarm = async () => {
      try {
        const { sound: s } = await Audio.Sound.createAsync(
          { uri: 'https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg' },
          { shouldPlay: true, isLooping: true, volume: 0.8 }
        );
        if (mounted) setSound(s);
      } catch (err) {
        console.warn('Alarm play failed:', err.message);
      }
    };

    if (alert && alert.visible) {
      Vibration.vibrate([0, 500, 200, 500]);
      notificationService.sendLocalNotification({ title: `Alert: ${alert.title || 'Hazard'}`, body: alert.body || '' });
      Notifications.setBadgeCountAsync(1).catch(() => {});
      playAlarm();

      // animation loop
      Animated.sequence([
        Animated.timing(fade, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.loop(
          Animated.sequence([
            Animated.timing(pulse, { toValue: 1.06, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
            Animated.timing(pulse, { toValue: 1.0, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
          ])
        ),
      ]).start();
    }

    return () => {
      mounted = false;
      if (sound) {
        sound.stopAsync().catch(() => {});
        sound.unloadAsync().catch(() => {});
      }
      Notifications.setBadgeCountAsync(0).catch(() => {});
      pulse.setValue(1);
      fade.setValue(0);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [alert]);

  if (!alert) return null;

  return (
    <Modal visible={!!alert} transparent animationType="fade">
      <Animated.View style={[styles.container, { opacity: fade }]}> 
        <Animated.View style={[styles.card, { transform: [{ scale: pulse }] }]}>
          <Text style={styles.title}>{alert?.title || 'Warning'}</Text>
          <Text style={styles.subtitle}>{alert?.body}</Text>
          <ScrollView style={styles.tips}>
            {alert?.safetyTips?.map((t, i) => (
              <View key={i} style={styles.tipCard}>
                <Text style={styles.tipText}>{t}</Text>
              </View>
            ))}
          </ScrollView>
          <TouchableOpacity style={styles.button} onPress={hideAlert}>
            <Text style={styles.buttonText}>Acknowledge</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
  card: { width: '90%', backgroundColor: colors.surface, padding: 18, borderRadius: 12, alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '800', color: colors.danger, marginBottom: 8 },
  subtitle: { fontSize: 16, color: colors.text, marginBottom: 12, textAlign: 'center' },
  tips: { maxHeight: 180, width: '100%', marginBottom: 12 },
  tipCard: { backgroundColor: '#f6f6f6', padding: 8, borderRadius: 8, marginBottom: 8 },
  tipText: { color: '#222' },
  button: { backgroundColor: colors.danger, paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: '700' },
});

export default DangerOverlay;
