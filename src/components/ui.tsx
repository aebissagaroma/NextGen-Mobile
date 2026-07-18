// Shared UI primitives — Button, Tag, Card, Field, Marker, SectionTitle, Loading.
import React from 'react';
import { Text, View, Pressable, TextInput, ActivityIndicator, StyleSheet, TextInputProps, ViewStyle } from 'react-native';
import { colors, fonts, radius } from '@/theme';

export function Marker({ children }: { children: React.ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <View style={{ width: 20, height: 1, backgroundColor: colors.accentGlow }} />
      <Text style={{ fontFamily: fonts.mono, fontSize: 10.5, letterSpacing: 1.8, color: colors.accentGlow }}>{children}</Text>
    </View>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <Text style={{ fontFamily: fonts.display, fontSize: 34, lineHeight: 34, color: colors.ink, textTransform: 'uppercase', letterSpacing: -0.5 }}>{children}</Text>;
}

export function Label({ children }: { children: React.ReactNode }) {
  return <Text style={{ fontFamily: fonts.mono, fontSize: 10, letterSpacing: 1.6, color: colors.ink3, textTransform: 'uppercase', marginBottom: 8 }}>{children}</Text>;
}

export function Button({ title, onPress, variant = 'solid', disabled, style }: { title: string; onPress?: () => void; variant?: 'solid' | 'ghost'; disabled?: boolean; style?: ViewStyle }) {
  const ghost = variant === 'ghost';
  return (
    <Pressable onPress={onPress} disabled={disabled} style={({ pressed }) => [
      styles.btn,
      ghost ? styles.btnGhost : styles.btnSolid,
      pressed && { opacity: 0.85 }, disabled && { opacity: 0.5 }, style,
    ]}>
      <Text style={[styles.btnText, { color: ghost ? colors.ink : colors.accentInk }]}>{title}</Text>
    </Pressable>
  );
}

export function Tag({ children, live }: { children?: React.ReactNode; live?: boolean }) {
  return (
    <View style={styles.tag}>
      {live && <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: colors.hot }} />}
      {children != null && <Text style={{ fontFamily: fonts.mono, fontSize: 10, letterSpacing: 1.4, color: colors.ink2, textTransform: 'uppercase' }}>{children}</Text>}
    </View>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Field(props: TextInputProps) {
  return <TextInput placeholderTextColor={colors.ink4} {...props} style={[styles.field, props.style]} />;
}

export function Loading({ label = 'LOADING…' }: { label?: string }) {
  return (
    <View style={{ padding: 40, alignItems: 'center', gap: 12 }}>
      <ActivityIndicator color={colors.accent} />
      <Text style={{ fontFamily: fonts.mono, fontSize: 11, letterSpacing: 2, color: colors.ink3 }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  btn: { height: 50, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 22, borderWidth: 1 },
  btnSolid: { backgroundColor: colors.accent, borderColor: colors.accent },
  btnGhost: { backgroundColor: 'transparent', borderColor: colors.lineStrong },
  btnText: { fontFamily: fonts.body, fontWeight: '700', fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderColor: colors.line2, borderRadius: radius.pill, paddingHorizontal: 8, paddingVertical: 4, alignSelf: 'flex-start' },
  card: { backgroundColor: colors.bg1, borderWidth: 1, borderColor: colors.line, borderRadius: radius.md },
  field: { height: 50, borderRadius: radius.sm, backgroundColor: colors.bg2, borderWidth: 1, borderColor: colors.line2, color: colors.ink, paddingHorizontal: 14, fontFamily: fonts.body, fontSize: 16 },
});
