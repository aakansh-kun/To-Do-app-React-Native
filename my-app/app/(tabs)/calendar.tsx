import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Agenda } from 'react-native-calendars';
import { CheckCircle2, Circle, Trash2, Clock } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

export default function CalendarScreen() {
  const [items, setItems] = useState<any>({
    '2026-04-28': [
      { id: '1', name: 'App Development Session', time: '10:00 AM', completed: false },
      { id: '2', name: 'UI/UX Polish', time: '04:30 PM', completed: true },
    ],
  });

  const toggleTask = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setItems((prevItems: any) => {
      const newItems = { ...prevItems };
      Object.keys(newItems).forEach(date => {
        newItems[date] = newItems[date].map((t: any) => 
          t.id === id ? { ...t, completed: !t.completed } : t
        );
      });
      return newItems;
    });
  };

  const deleteTask = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setItems((prevItems: any) => {
      const newItems = { ...prevItems };
      Object.keys(newItems).forEach(date => {
        newItems[date] = newItems[date].filter((t: any) => t.id !== id);
      });
      return newItems;
    });
  };

  const renderItem = (item: any) => {
    return (
      <View style={[styles.itemCard, item.completed && styles.completedCard]}>
        {/* Notice the arrow function () => here! */}
        <TouchableOpacity style={styles.itemContent} onPress={() => toggleTask(item.id)}>
          {item.completed ? <CheckCircle2 size={22} color="#6366F1" /> : <Circle size={22} color="#CBD5E1" />}
          <View>
            <Text style={[styles.itemTitle, item.completed && styles.strikeText]}>{item.name}</Text>
            <View style={styles.timeRow}>
              <Clock size={12} color="#94A3B8" />
              <Text style={styles.timeText}>{item.time}</Text>
            </View>
          </View>
        </TouchableOpacity>
        
        {/* And here! */}
        <TouchableOpacity onPress={() => deleteTask(item.id)}>
          <Trash2 size={18} color="#F87171" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Agenda
        items={items}
        selected={new Date().toISOString().split('T')[0]}
        renderItem={renderItem}
        renderEmptyData={() => (
          <View style={styles.emptyContainer}><Text style={styles.emptyText}>No sessions scheduled</Text></View>
        )}
        theme={{
          selectedDayBackgroundColor: '#6366F1',
          todayTextColor: '#6366F1',
          agendaKnobColor: '#6366F1',
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  itemCard: {
    backgroundColor: '#FFF', flex: 1, borderRadius: 15, padding: 15,
    marginRight: 15, marginTop: 17, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', elevation: 3,
  },
  completedCard: { opacity: 0.6, backgroundColor: '#F1F5F9' },
  itemContent: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  itemTitle: { fontSize: 16, fontWeight: '700', color: '#1E293B' },
  strikeText: { textDecorationLine: 'line-through', color: '#94A3B8' },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  timeText: { fontSize: 12, color: '#94A3B8' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#94A3B8', fontSize: 14 }
});