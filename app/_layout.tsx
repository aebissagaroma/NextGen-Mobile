// Root layout — loads fonts, provides auth context, and defines the stack.
import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SystemUI from 'expo-system-ui';
import { useFonts, SairaCondensed_700Bold, SairaCondensed_800ExtraBold } from '@expo-google-fonts/saira-condensed';
import { Saira_800ExtraBold } from '@expo-google-fonts/saira';
import { AuthProvider } from '@/context/AuthContext';
import { colors } from '@/theme';

export default function RootLayout() {
  const [loaded] = useFonts({ SairaCondensed_700Bold, SairaCondensed_800ExtraBold, Saira_800ExtraBold });
  useEffect(() => { SystemUI.setBackgroundColorAsync(colors.bg); }, []);
  if (!loaded) return null;

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg }, animation: 'fade' }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="register" options={{ presentation: 'modal' }} />
          <Stack.Screen name="my-entry" />
          <Stack.Screen name="player/[tag]" />
        </Stack>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
