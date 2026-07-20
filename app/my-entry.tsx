// My entry & match schedule — the player's own registrations + status.
import React, { useEffect, useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/Screen';
import { Button, Card, Loading, Marker, Tag } from '@/components/ui';
import { colors, fonts } from '@/theme';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export default function MyEntry() {
  const { user, loading, signOut } = useAuth();
  const [entries, setEntries] = useState<any[] | null>(null);

  useEffect(() => {
    if (loading) return;
    if (!user) { router.replace('/onboarding'); return; }
    api.myRegistrations().then((d) => setEntries(d.registrations)).catch(() => setEntries([]));
  }, [user, loading]);

  return (
    <Screen>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <Marker>YOUR ENTRY</Marker>
        <Pressable onPress={() => router.back()}><Ionicons name="chevron-back" size={24} color={colors.ink3} /></Pressable>
      </View>
      <Text style={{ fontFamily: fonts.display, fontSize: 34, color: colors.ink, textTransform: 'uppercase', marginBottom: 8 }}>My <Text style={{ color: colors.accentGlow }}>Entries</Text></Text>
      {user && <Text style={{ fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1, color: colors.ink3, marginBottom: 24 }}>{user.email}</Text>}

      {entries === null ? <Loading /> : entries.length === 0 ? (
        <Card style={{ padding: 28, alignItems: 'center', gap: 14 }}>
          <Text style={{ color: colors.ink2, fontSize: 14.5, textAlign: 'center' }}>You haven&apos;t entered a bracket yet.</Text>
          <Button title="Register now →" onPress={() => router.push('/register')} style={{ alignSelf: 'stretch' }} />
        </Card>
      ) : (
        <View style={{ gap: 14 }}>
          {entries.map((e) => (
            <Card key={e.id} style={{ padding: 18 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View>
                  <Text style={{ fontFamily: fonts.mono, fontSize: 10, letterSpacing: 1.5, color: colors.ink3 }}>{e.club_code}</Text>
                  <Text style={{ fontFamily: fonts.display2, fontSize: 22, color: colors.ink, marginTop: 4 }}>{e.club_name}</Text>
                </View>
                <Tag>{String(e.status).toUpperCase()}</Tag>
              </View>
              <View style={{ marginTop: 16, paddingTop: 14, borderTopWidth: 1, borderTopColor: colors.line, gap: 10 }}>
                <Row k="GAMERTAG" v={e.gamertag} />
                <Row k="PLATFORM" v={e.platform || '—'} />
                <Row k="PAYMENT" v={String(e.payment_status).toUpperCase()} />
                <Row k="NEXT" v="Bracket draw · 05 Jul 2026" />
              </View>
              <Pressable onPress={() => router.push(`/player/${encodeURIComponent(e.gamertag)}`)} style={{ marginTop: 16 }}>
                <Text style={{ fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1.5, color: colors.accentGlow }}>VIEW PROFILE →</Text>
              </Pressable>
            </Card>
          ))}
        </View>
      )}

      {user && <Button title="Sign out" variant="ghost" onPress={async () => { await signOut(); router.replace('/(tabs)'); }} style={{ marginTop: 28 }} />}
    </Screen>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text style={{ fontFamily: fonts.mono, fontSize: 10.5, letterSpacing: 1.5, color: colors.ink3 }}>{k}</Text>
      <Text style={{ fontFamily: fonts.mono, fontSize: 11.5, letterSpacing: 0.5, color: colors.ink }}>{v}</Text>
    </View>
  );
}
