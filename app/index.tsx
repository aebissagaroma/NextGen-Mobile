// Entry gate — routes to the tabs (fans can browse) but is the single mount
// point that waits for the session check. Anyone can browse; auth is only
// required to register (guarded in the register screen).
import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { colors } from '@/theme';

export default function Index() {
  const { loading } = useAuth();
  useEffect(() => { if (!loading) router.replace('/(tabs)'); }, [loading]);
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator color={colors.accent} />
    </View>
  );
}
