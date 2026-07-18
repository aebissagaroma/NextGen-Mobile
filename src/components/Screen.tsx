// Screen wrapper — obsidian background, safe-area aware, optional scroll + header.
import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/theme';

export function Screen({ children, scroll = true, pad = true }: { children: React.ReactNode; scroll?: boolean; pad?: boolean }) {
  const insets = useSafeAreaInsets();
  const padding = { paddingTop: insets.top + 8, paddingHorizontal: pad ? 20 : 0, paddingBottom: 40 };
  if (scroll) {
    return (
      <View style={styles.root}>
        <ScrollView contentContainerStyle={padding} showsVerticalScrollIndicator={false}>{children}</ScrollView>
      </View>
    );
  }
  return <View style={[styles.root, padding]}>{children}</View>;
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: colors.bg } });
