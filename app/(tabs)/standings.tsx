// League table — reads standings; taps route to player profiles.
import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Card, Loading, Marker } from '@/components/ui';
import { colors, fonts } from '@/theme';
import { api } from '@/lib/api';

export default function Standings() {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api.standings().then((d) => setRows(d.standings)).catch(() => setRows([])).finally(() => setLoading(false)); }, []);

  return (
    <Screen>
      <Marker>FILE/06 · TABLE</Marker>
      <Text style={{ fontFamily: fonts.display, fontSize: 30, color: colors.ink, textTransform: 'uppercase', marginTop: 12, marginBottom: 6 }}>League <Text style={{ color: colors.accentGlow }}>Table</Text></Text>
      <Text style={{ color: colors.ink3, fontSize: 13, marginBottom: 20 }}>38 gameweeks, round-robin. Populates once the season kicks off on 15 Aug 2026.</Text>

      {loading ? <Loading /> : rows.length === 0 ? (
        <Card style={{ padding: 32, alignItems: 'center', gap: 10 }}>
          <Text style={{ fontFamily: fonts.mono, fontSize: 10, letterSpacing: 2.5, color: colors.accentGlow }}>SEASON NOT STARTED</Text>
          <Text style={{ fontFamily: fonts.display, fontSize: 26, color: colors.ink }}>KICKOFF · 15 AUG 2026</Text>
        </Card>
      ) : (
        <View style={{ borderWidth: 1, borderColor: colors.line2, borderRadius: 6, overflow: 'hidden' }}>
          <View style={{ flexDirection: 'row', paddingVertical: 10, paddingHorizontal: 14, borderBottomWidth: 1, borderBottomColor: colors.line2 }}>
            {['#', 'PLAYER', 'P', 'GD', 'PTS'].map((h, i) => (
              <Text key={h} style={{ fontFamily: fonts.mono, fontSize: 9.5, letterSpacing: 1.4, color: colors.ink3, width: i === 1 ? undefined : 34, flex: i === 1 ? 1 : undefined, textAlign: i === 1 ? 'left' : 'center' }}>{h}</Text>
            ))}
          </View>
          <ScrollView>
            {rows.map((r, i) => (
              <Pressable key={r.player_tag} onPress={() => router.push(`/player/${encodeURIComponent(r.player_tag)}`)} style={({ pressed }) => [{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 14, borderBottomWidth: 1, borderBottomColor: colors.line }, pressed && { backgroundColor: 'rgba(255,255,255,0.02)' }]}>
                <Text style={{ width: 34, textAlign: 'center', fontFamily: fonts.mono, fontSize: 12, color: colors.ink3 }}>{i + 1}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: fonts.display2, fontSize: 15, color: colors.ink }}>{r.player_tag}</Text>
                  <Text style={{ fontFamily: fonts.mono, fontSize: 9.5, letterSpacing: 1, color: colors.ink4 }}>{r.club_code}</Text>
                </View>
                <Text style={{ width: 34, textAlign: 'center', fontFamily: fonts.mono, fontSize: 12, color: colors.ink2 }}>{r.played}</Text>
                <Text style={{ width: 34, textAlign: 'center', fontFamily: fonts.mono, fontSize: 12, color: colors.ink2 }}>{r.gd}</Text>
                <Text style={{ width: 34, textAlign: 'center', fontFamily: fonts.mono, fontSize: 13, color: colors.accentGlow, fontWeight: '700' }}>{r.points}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      )}
    </Screen>
  );
}
