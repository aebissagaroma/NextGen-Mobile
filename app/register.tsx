// Register for a club bracket. Requires a session — redirects to onboarding
// if the user isn't verified.
import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/Screen';
import { Button, Field, Label, Marker } from '@/components/ui';
import { colors, fonts } from '@/theme';
import { CLUBS } from '@/data';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

const PLATFORMS = ['PS5', 'PC', 'XBOX'];

export default function Register() {
  const { user, loading } = useAuth();
  const { club: preClub } = useLocalSearchParams<{ club?: string }>();
  const [fullName, setFullName] = useState('');
  const [gamertag, setGamertag] = useState('');
  const [clubCode, setClubCode] = useState(preClub || '');
  const [platform, setPlatform] = useState('PS5');
  const [city, setCity] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => { if (!loading && !user) router.replace('/onboarding'); }, [loading, user]);

  async function submit() {
    setBusy(true); setErr(null);
    try {
      await api.register({ fullName, gamertag, clubCode, platform, city });
      setDone(true);
    } catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  }

  if (done) return (
    <Screen>
      <View style={{ alignItems: 'center', paddingTop: 60, gap: 16 }}>
        <Ionicons name="checkmark-circle" size={64} color={colors.accentGlow} />
        <Text style={{ fontFamily: fonts.display, fontSize: 44, color: colors.accentGlow }}>YOU&apos;RE IN.</Text>
        <Text style={{ color: colors.ink2, fontSize: 15, textAlign: 'center', lineHeight: 22, maxWidth: 300 }}>Your entry is logged. You&apos;ll get bracket seeding before the live draw on 05 July 2026.</Text>
        <Button title="View my entry →" onPress={() => router.replace('/my-entry')} style={{ marginTop: 12, alignSelf: 'stretch' }} />
        <Button title="Back home" variant="ghost" onPress={() => router.replace('/(tabs)')} style={{ alignSelf: 'stretch' }} />
      </View>
    </Screen>
  );

  return (
    <Screen>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <Marker>ENTER · QUALIFIER</Marker>
        <Pressable onPress={() => router.back()}><Ionicons name="close" size={24} color={colors.ink3} /></Pressable>
      </View>
      <Text style={{ fontFamily: fonts.display, fontSize: 34, color: colors.ink, textTransform: 'uppercase', marginBottom: 24 }}>Register <Text style={{ color: colors.accentGlow }}>your run.</Text></Text>

      <View style={{ gap: 18 }}>
        <View><Label>Full name</Label><Field value={fullName} onChangeText={setFullName} placeholder="Your legal name" /></View>
        <View><Label>Gamertag</Label><Field value={gamertag} onChangeText={setGamertag} placeholder="In-game name" autoCapitalize="none" /></View>

        <View>
          <Label>Club to represent</Label>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 2 }}>
            {CLUBS.map((c) => {
              const on = c.code === clubCode;
              return (
                <Pressable key={c.code} onPress={() => setClubCode(c.code)} style={{ paddingHorizontal: 14, paddingVertical: 12, borderRadius: 2, borderWidth: 1, borderColor: on ? colors.accent : colors.line2, backgroundColor: on ? 'rgba(199,154,58,0.1)' : colors.bg1 }}>
                  <Text style={{ fontFamily: fonts.mono, fontSize: 12, letterSpacing: 1, color: on ? colors.accentGlow : colors.ink2 }}>{c.code}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
          {!!clubCode && <Text style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.ink3, marginTop: 6 }}>{CLUBS.find((c) => c.code === clubCode)?.name}</Text>}
        </View>

        <View>
          <Label>Platform</Label>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {PLATFORMS.map((p) => {
              const on = p === platform;
              return (
                <Pressable key={p} onPress={() => setPlatform(p)} style={{ flex: 1, paddingVertical: 12, borderRadius: 2, borderWidth: 1, borderColor: on ? colors.accent : colors.line2, backgroundColor: on ? 'rgba(199,154,58,0.1)' : colors.bg1, alignItems: 'center' }}>
                  <Text style={{ fontFamily: fonts.mono, fontSize: 12, color: on ? colors.accentGlow : colors.ink2 }}>{p}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View><Label>City (optional)</Label><Field value={city} onChangeText={setCity} placeholder="Addis Ababa" /></View>
        {/* TODO(dev): add remaining fields per the backend RegistrationInput
            (date of birth / 16+, EA·PSN·Xbox ID, jersey name, rules acceptance). */}

        {err && <Text style={{ color: '#FFC7BC', fontSize: 13 }}>{err}</Text>}
        <Button title={busy ? 'Submitting…' : 'Submit entry →'} onPress={submit} disabled={busy || !fullName || !gamertag || !clubCode} />
      </View>
    </Screen>
  );
}
