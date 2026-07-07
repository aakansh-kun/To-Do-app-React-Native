import React, { createContext, useState, useContext, useMemo } from 'react';

const TodoContext = createContext<any>(null);

export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
  const [todoList, setTodoList] = useState<any[]>([]);
  const [isDark, setIsDark] = useState(false);
  const [focusMinutes, setFocusMinutes] = useState(0);

  // Dynamic Theme Mapping
  const theme = isDark 
    ? { bg: '#0F172A', card: '#1E293B', text: '#F8FAFC', accent: '#6366F1' } 
    : { bg: '#F8FAFC', card: '#FFF', text: '#1E293B', accent: '#6366F1' };

  // Real-time Stats Calculation
  const stats = useMemo(() => {
    const total = todoList.length;
    const completed = todoList.filter(t => t.completed).length;
    
    return {
      total,
      completed,
      efficiency: total > 0 ? Math.round((completed / total) * 100) : 0,
      focusTime: focusMinutes,
      categories: [
        { label: 'Work', count: todoList.filter(t => t.category === 'work').length, color: '#6366F1' },
        { label: 'Personal', count: todoList.filter(t => t.category === 'personal').length, color: '#EC4899' },
        { label: 'Study', count: todoList.filter(t => t.category === 'study').length, color: '#10B981' },
      ]
    };
  }, [todoList, focusMinutes]);

  return (
    <TodoContext.Provider value={{ todoList, setTodoList, isDark, setIsDark, theme, stats, setFocusMinutes }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => useContext(TodoContext);