import React, { useState, useMemo } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import { Plus, Trash2, CheckCircle2, Circle, Moon, Sun, Briefcase, User, GraduationCap } from 'lucide-react-native';
import Animated, { FadeInRight, FadeOutLeft, LinearTransition } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTodos } from '../context/TodoContext'; 

const CATEGORIES = [
  { id: 'work', label: 'Work', icon: Briefcase, color: '#6366F1' },
  { id: 'personal', label: 'Personal', icon: User, color: '#EC4899' },
  { id: 'study', label: 'Study', icon: GraduationCap, color: '#10B981' },
];

export default function TasksScreen() {
  // Use Global State instead of local state
  const { todoList, setTodoList, isDark, setIsDark, theme } = useTodos();
  
  const [task, setTask] = useState('');
  const [selectedCat, setSelectedCat] = useState('work');
  
  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(today);

  // Generate 14-day Mini Calendar
  const dates = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i);
      return { 
        full: d.toISOString().split('T')[0], 
        day: d.toLocaleDateString('en-US', { weekday: 'short' }), 
        date: d.getDate() 
      };
    });
  }, []);

  const addTask = () => {
    if (!task.trim()) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    
    const newTask = { 
      id: Date.now().toString(), 
      text: task, 
      category: selectedCat, 
      completed: false, 
      date: selectedDate,
      color: CATEGORIES.find(c => c.id === selectedCat)?.color 
    };
    
    setTodoList([newTask, ...todoList]);
    setTask('');
  };

  const toggleTask = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTodoList(todoList.map((t: { id: string; completed: any; }) => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setTodoList(todoList.filter((t: { id: string; }) => t.id !== id));
  };

  const filteredTasks = todoList.filter((t: { date: string; }) => t.date === selectedDate);

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: theme.text }]}>Daily Plan</Text>
          <Text style={styles.dateLabel}>{new Date(selectedDate).toDateString()}</Text>
        </View>
        <TouchableOpacity 
          onPress={() => {
            Haptics.selectionAsync();
            setIsDark(!isDark);
          }} 
          style={[styles.themeBtn, { backgroundColor: theme.card }]}
        >
          {isDark ? <Sun color="#FACC15" size={22} /> : <Moon color="#6366F1" size={22} />}
        </TouchableOpacity>
      </View>

      {/* MINI CALENDAR */}
      <View style={styles.calendarContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateList}>
          {dates.map((d) => (
            <TouchableOpacity 
              key={d.full} 
              onPress={() => setSelectedDate(d.full)} 
              style={[styles.dateCard, { backgroundColor: selectedDate === d.full ? '#6366F1' : theme.card }]}
            >
              <Text style={[styles.dateText, { color: selectedDate === d.full ? '#FFF' : '#94A3B8' }]}>{d.day}</Text>
              <Text style={[styles.dateNum, { color: selectedDate === d.full ? '#FFF' : theme.text }]}>{d.date}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* CATEGORY SELECTOR */}
      <View style={styles.catRow}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity 
            key={cat.id} 
            onPress={() => setSelectedCat(cat.id)} 
            style={[styles.catChip, { backgroundColor: selectedCat === cat.id ? cat.color : theme.card }]}
          >
            <cat.icon size={14} color={selectedCat === cat.id ? '#FFF' : theme.text} />
            <Text style={[styles.catLabel, { color: selectedCat === cat.id ? '#FFF' : theme.text }]}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* TASK LIST */}
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item }) => (
          <Animated.View 
            entering={FadeInRight} 
            exiting={FadeOutLeft} 
            style={[styles.taskCard, { backgroundColor: theme.card, borderLeftColor: item.color }]}
          >
            <TouchableOpacity style={styles.taskMain} onPress={() => toggleTask(item.id)}>
              {item.completed ? <CheckCircle2 color="#6366F1" size={24} /> : <Circle color="#CBD5E1" size={24} />}
              <Text style={[styles.taskText, { color: theme.text }, item.completed && styles.strike]}>
                {item.text}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => deleteTask(item.id)} style={styles.trashBtn}>
              <Trash2 size={18} color="#F87171" />
            </TouchableOpacity>
          </Animated.View>
        )}
      />

      {/* INPUT PILL */}
      <View style={[styles.inputPill, { backgroundColor: theme.card }]}>
        <TextInput 
          style={[styles.input, { color: theme.text }]} 
          placeholder="I need to..." 
          placeholderTextColor="#94A3B8" 
          value={task} 
          onChangeText={setTask} 
        />
        <TouchableOpacity style={styles.addBtn} onPress={addTask}>
          <Plus color="#FFF" size={24} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  title: { fontSize: 30, fontWeight: '800' },
  dateLabel: { color: '#94A3B8', fontWeight: '700', fontSize: 13, marginTop: 2 },
  themeBtn: { padding: 12, borderRadius: 16, elevation: 3 },
  calendarContainer: { marginHorizontal: -20, marginBottom: 25 },
  dateList: { paddingHorizontal: 20, gap: 12 },
  dateCard: { width: 55, height: 75, borderRadius: 18, alignItems: 'center', justifyContent: 'center', elevation: 2 },
  dateText: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
  dateNum: { fontSize: 18, fontWeight: '800' },
  catRow: { flexDirection: 'row', gap: 8, marginBottom: 25 },
  catChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 20 },
  catLabel: { fontSize: 12, fontWeight: '700' },
  taskCard: { 
    flexDirection: 'row', padding: 18, borderRadius: 20, marginBottom: 12, 
    alignItems: 'center', elevation: 3, borderLeftWidth: 5
  },
  taskMain: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 15 },
  taskText: { fontSize: 16, fontWeight: '600' },
  strike: { textDecorationLine: 'line-through', opacity: 0.5 },
  trashBtn: { padding: 8, backgroundColor: 'rgba(248, 113, 113, 0.1)', borderRadius: 10 },
  inputPill: { 
    flexDirection: 'row', padding: 8, borderRadius: 30, 
    position: 'absolute', bottom: 30, left: 20, right: 20, elevation: 15 
  },
  input: { flex: 1, paddingHorizontal: 15, fontSize: 16 },
  addBtn: { backgroundColor: '#6366F1', width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' }
});