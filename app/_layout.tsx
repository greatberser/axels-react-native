import { useAuthStore } from '@/stores/authStore';
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from '@react-navigation/native';
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View, useColorScheme } from 'react-native';

export default function RootLayout() {
  const scheme = useColorScheme(); // 'light' | 'dark'
  const loadUser = useAuthStore((s) => s.loadUser);
  const loading = useAuthStore((s) => s.loading);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ThemeProvider value={scheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
    </ThemeProvider>
  );
}
