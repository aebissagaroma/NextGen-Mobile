// Home / dashboard — countdown, quick actions, timeline, my entry teaser.
import React, { useEffect, useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/Screen';
import { Mark } from '@/components/Mark';
import { Card, Marker, Tag } from '@/components/ui';
import { colors, fonts } from '@/theme';
import { DRAFT_DAY, TIMELINE } from '@/data';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/lib/api';

function useCountdown(target: number) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const diff = Math.max(0, target - now);
  return { d: Math.floor(diff / 86400000), h: Math.floor((diff % 86400000) / 3600000), m: Math.floor((diff % 3600000) / 60000), s: Math.floor((diff % 60000) / 1000) };
}
const pad = (n: number) => String(n).padStart(2, '0');

export default function Home() {
  const { user } = useAuth();
  const c = useCountdown(DRAFT_DAY);
  const [entries, setEntries] = useState<any[]>([]);
  useEffect(() => { if (user) api.myRegistrations().then((d) => setEntries(d.registrations)).catch(() => {}); }, [user]);

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Mark size={44} />
          <View>
            <Text style={{ fontFamily: fonts.mono, fontSize: 8.5, letterSpacing: 2.5, color: colors.ink3 }}>NEXGEN PLC</Text>
            <Text style={{ fontFamily: fonts.display, fontSize: 16, color: colors.ink, letterSpacing: 0.5 }}>ELECTROCUP <Text style={{ color: colors.accentGlow }}>26</Text></Text>
          </View>
        </View>
        <Tag live>ANNOUNCING</Tag>
      </View>

      {/* Countdown */}
      <Card style={{ padding: 20, marginBottom: 16 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <Text style={{ fontFamily: fonts.mono, fontSize: 10, letterSpacing: 2, color: colors.ink3 }}>COUNTDOWN · DRAFT DAY</Text>
          <Tag>18 JUL 2026</Tag>
        </View>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {[{ v: pad(c.d), l: 'DAYS' }, { v: pad(c.h), l: 'HRS' }, { v: pad(c.m), l: 'MIN' }, { v: pad(c.s), l: 'SEC' }].map((x) => (
            <View key={x.l} style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.025)', borderWidth: 1, borderColor: colors.line2, borderRadius: 2, paddingVertical: 12, alignItems: 'center' }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 32, color: colors.ink }}>{x.v}</Text>
              <Text style={{ fontFamily: fonts.mono, fontSize: 8.5, letterSpacing: 2, color: colors.ink3, marginTop: 4 }}>{x.l}</Text>
            </View>
          ))}
        </View>
      </Card>

      {/* Quick actions */}
      <View style={{ flexDirection: 'row', gap: 12, marginBottom: 24 }}>
        <QuickAction icon="add-circle-outline" label="REGISTER" onPress={() => router.push('/register')} primary />
        <QuickAction icon="calendar-outline" label="MY ENTRY" onPress={() => router.push(user ? '/my-entry' : '/onboarding')} />
      </View>

      {user && entries.length > 0 && (
        <Pressable onPress={() => router.push('/my-entry')}>
          <Card style={{ padding: 18, marginBottom: 24 }}>
            <Marker>YOUR ENTRY</Marker>
            <Text style={{ fontFamily: fonts.display2, fontSize: 20, color: colors.ink, marginTop: 10 }}>{entries[0].club_name}</Text>
            <Text style={{ fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1, color: colors.ink3, marginTop: 4 }}>{entries[0].gamertag} · {String(entries[0].status).toUpperCase()}</Text>
          </Card>
        </Pressable>
      )}

      {/* Timeline */}
      <Marker>TOURNAMENT PATH</Marker>
      <View style={{ marginTop: 14, gap: 1, backgroundColor: colors.line, borderWidth: 1, borderColor: colors.line, borderRadius: 6, overflow: 'hidden' }}>
        {TIMELINE.map((t, i) => (
          <View key={t.phase} style={{ backgroundColor: t.state === 'live' ? 'rgba(199,154,58,0.06)' : colors.bg1, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: fonts.mono, fontSize: 9, letterSpacing: 2, color: t.state === 'live' ? colors.accentGlow : colors.ink4 }}>{pad(i + 1)} · {t.state === 'live' ? 'NOW' : 'NEXT'}</Text>
              <Text style={{ fontFamily: fonts.display2, fontSize: 16, color: colors.ink, marginTop: 4 }}>{t.phase}</Text>
              <Text style={{ fontFamily: fonts.mono, fontSize: 10, color: colors.ink4, marginTop: 2 }}>{t.note}</Text>
            </View>
            <Text style={{ fontFamily: fonts.mono, fontSize: 10.5, letterSpacing: 0.5, color: colors.ink2 }}>{t.date}</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}

function QuickAction({ icon, label, onPress, primary }: { icon: any; label: string; onPress: () => void; primary?: boolean }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ flex: 1, borderWidth: 1, borderColor: primary ? colors.accent : colors.line2, backgroundColor: primary ? 'rgba(199,154,58,0.1)' : colors.bg1, borderRadius: 6, padding: 18, gap: 10 }, pressed && { opacity: 0.85 }]}>
      <Ionicons name={icon} size={22} color={primary ? colors.accentGlow : colors.ink2} />
      <Text style={{ fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1.5, color: primary ? colors.accentGlow : colors.ink }}>{label}</Text>
    </Pressable>
  );
}
