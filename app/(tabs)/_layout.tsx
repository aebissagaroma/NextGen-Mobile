// Bottom tab bar — Home, Bracket, Table, Prize, Alerts. Matches the site's
// obsidian/gold system.
import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '@/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accentGlow,
        tabBarInactiveTintColor: colors.ink4,
        tabBarStyle: { backgroundColor: colors.bg1, borderTopColor: colors.line, height: 84, paddingTop: 8 },
        tabBarLabelStyle: { fontFamily: fonts.mono, fontSize: 9, letterSpacing: 1 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'HOME', tabBarIcon: ({ color, size }) => <Ionicons name="grid-outline" color={color} size={size - 2} /> }} />
      <Tabs.Screen name="bracket" options={{ title: 'BRACKET', tabBarIcon: ({ color, size }) => <Ionicons name="git-network-outline" color={color} size={size - 2} /> }} />
      <Tabs.Screen name="standings" options={{ title: 'TABLE', tabBarIcon: ({ color, size }) => <Ionicons name="list-outline" color={color} size={size - 2} /> }} />
      <Tabs.Screen name="prize" options={{ title: 'PRIZE', tabBarIcon: ({ color, size }) => <Ionicons name="trophy-outline" color={color} size={size - 2} /> }} />
      <Tabs.Screen name="notifications" options={{ title: 'ALERTS', tabBarIcon: ({ color, size }) => <Ionicons name="notifications-outline" color={color} size={size - 2} /> }} />
    </Tabs>
  );
}
