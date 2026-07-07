import React from 'react';
import { Tabs } from 'expo-router';
import { ListTodo, Timer, BarChart3 } from 'lucide-react-native';
import { useTodos } from '../context/TodoContext';

export default function TabLayout() {
  const { theme, isDark } = useTodos();

  return (
    <Tabs screenOptions={{ 
      tabBarActiveTintColor: '#6366F1',
      tabBarInactiveTintColor: '#94A3B8',
      tabBarStyle: { 
        height: 70, 
        paddingBottom: 12, 
        paddingTop: 8,
        backgroundColor: theme.card,
        borderTopWidth: 0,
        elevation: 10
      },
      headerShown: false 
    }}>
      <Tabs.Screen name="index" options={{ title: 'Tasks', tabBarIcon: ({ color }) => <ListTodo size={24} color={color} /> }} />
      <Tabs.Screen name="focus" options={{ title: 'Focus', tabBarIcon: ({ color }) => <Timer size={24} color={color} /> }} />
      <Tabs.Screen name="stats" options={{ title: 'Insights', tabBarIcon: ({ color }) => <BarChart3 size={24} color={color} /> }} />
      {/* Remove the old calendar route if it still exists */}
      <Tabs.Screen name="calendar" options={{ href: null }} />
    </Tabs>
  );
}