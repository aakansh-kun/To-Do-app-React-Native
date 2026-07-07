import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions, Platform, Modal, TextInput } from 'react-native';
import { Play, Pause, RotateCcw, Plus, Minus, Zap, X, Clock } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useTodos } from '../context/TodoContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function FocusScreen() {
  const { theme, setFocusMinutes, isDark } = useTodos();
  const [seconds, setSeconds] = useState(1500);
  const [isActive, setIsActive] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [inputMins, setInputMins] = useState('25');

  useEffect(() => {
    let interval: any;
    if (isActive && seconds > 0) {
      interval = setInterval(() => setSeconds(s => s - 1), 1000);
    } else if (seconds === 0 && isActive) {
      setFocusMinutes((prev: number) => prev + Math.floor(1500 / 60));
      setIsActive(false);
      if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <View style={styles.responsiveWrapper}>
        
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.badge}><Zap size={14} color="#6366F1" fill="#6366F1" /><Text style={styles.badgeText}>DEEP WORK</Text></View>
          <Text style={[styles.title, { color: theme.text }]}>Focus Timer</Text>
        </View>

        {/* Main Timer Display */}
        <View style={[styles.glassCard, { backgroundColor: theme.card, borderColor: isDark ? '#334155' : '#E2E8F0' }]}>
          <TouchableOpacity 
            disabled={isActive} 
            onPress={() => setModalVisible(true)}
            style={styles.timerContent}
          >
            <Text style={[styles.timerText, { color: theme.text }]}>{formatTime(seconds)}</Text>
            {!isActive && <Text style={styles.editHint}>Tap to edit</Text>}
          </TouchableOpacity>

          {/* Controls Container */}
          <View style={styles.actionRow}>
            {!isActive && (
              <TouchableOpacity onPress={() => setSeconds(s => Math.max(60, s - 300))} style={styles.circleBtn}>
                <Minus color="#6366F1" size={20} />
              </TouchableOpacity>
            )}

            <TouchableOpacity 
              onPress={() => {
                if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                setIsActive(!isActive);
              }} 
              style={[styles.playBtn, { backgroundColor: isActive ? '#F87171' : '#6366F1' }]}
            >
              {isActive ? <Pause color="#FFF" fill="#FFF" size={30} /> : <Play color="#FFF" fill="#FFF" size={30} />}
            </TouchableOpacity>

            {!isActive && (
              <TouchableOpacity onPress={() => setSeconds(s => s + 300)} style={styles.circleBtn}>
                <Plus color="#6366F1" size={20} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Preset Sessions */}
        <View style={styles.presetGrid}>
          {[15, 25, 45, 60].map(m => (
            <TouchableOpacity 
              key={m} 
              onPress={() => { setSeconds(m * 60); setIsActive(false); }}
              style={[styles.presetItem, { backgroundColor: theme.card }]}
            >
              <Clock size={16} color="#94A3B8" />
              <Text style={[styles.presetText, { color: theme.text }]}>{m}m</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity onPress={() => {setIsActive(false); setSeconds(1500);}} style={styles.resetLink}>
          <RotateCcw size={16} color="#94A3B8" />
          <Text style={styles.resetText}>Reset to default</Text>
        </TouchableOpacity>
      </View>

      {/* Manual Input Modal */}
      <Modal visible={isModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.card }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Enter Minutes</Text>
            <TextInput 
              style={[styles.modalInput, { color: theme.text, borderBottomColor: '#6366F1' }]}
              keyboardType="number-pad"
              value={inputMins}
              onChangeText={setInputMins}
              autoFocus
            />
            <TouchableOpacity style={styles.saveBtn} onPress={() => { setSeconds(parseInt(inputMins) * 60); setModalVisible(false); }}>
              <Text style={styles.saveBtnText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center' },
  responsiveWrapper: { width: '100%', maxWidth: 480, paddingHorizontal: 25, paddingTop: 60 },
  header: { alignItems: 'center', marginBottom: 40 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(99, 102, 241, 0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginBottom: 10 },
  badgeText: { color: '#6366F1', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  title: { fontSize: 28, fontWeight: '900' },
  glassCard: { width: '100%', borderRadius: 45, padding: 40, alignItems: 'center', borderWidth: 1, elevation: 10, shadowOpacity: 0.1 },
  timerContent: { alignItems: 'center', marginBottom: 30 },
  timerText: { fontSize: 80, fontWeight: '900', fontVariant: ['tabular-nums'] },
  editHint: { color: '#94A3B8', fontSize: 12, fontWeight: '600', marginTop: -5 },
  actionRow: { flexDirection: 'row', alignItems: 'center', gap: 25 },
  circleBtn: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: 'rgba(99, 102, 241, 0.1)', justifyContent: 'center', alignItems: 'center' },
  playBtn: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', elevation: 5 },
  presetGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginTop: 40 },
  presetItem: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 15, width: '45%', justifyContent: 'center' },
  presetText: { fontWeight: '700', fontSize: 15 },
  resetLink: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 30, alignSelf: 'center' },
  resetText: { color: '#94A3B8', fontWeight: '600', fontSize: 14 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: 300, padding: 30, borderRadius: 30, alignItems: 'center' },
  modalTitle: { fontSize: 18, fontWeight: '700', marginBottom: 15 },
  modalInput: { width: '100%', borderBottomWidth: 2, fontSize: 32, textAlign: 'center', marginBottom: 25 },
  saveBtn: { backgroundColor: '#6366F1', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 15 },
  saveBtnText: { color: '#FFF', fontWeight: '700' }
});