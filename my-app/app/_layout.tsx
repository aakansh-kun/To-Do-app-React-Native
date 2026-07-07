import { Stack } from 'expo-router';
import { TodoProvider } from './context/TodoContext';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { Zap } from 'lucide-react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

// Prevent splash from hiding until we are ready
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    // Simulate asset loading or data fetching
    setTimeout(async () => {
      setAppReady(true);
      await SplashScreen.hideAsync();
    }, 2000);
  }, []);

  if (!appReady) {
    return (
      <View style={styles.splash}>
        <Animated.View entering={FadeIn.duration(800)} exiting={FadeOut}>
          <Zap size={60} color="#FFF" fill="#FFF" />
        </Animated.View>
        <ActivityIndicator size="small" color="#FFF" style={{ marginTop: 20 }} />
      </View>
    );
  }

  return (
    <TodoProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </TodoProvider>
  );
}

const styles = StyleSheet.create({
  splash: { flex: 1, backgroundColor: '#6366F1', justifyContent: 'center', alignItems: 'center' }
});