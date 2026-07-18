// Player profile — registration, standing, and matches for a gamertag.
import React, { useEffect, useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/Screen';
import { Card, Loading, Marker } from '@/components/ui';
import { colors, fonts } from '@/theme';
import { api } from '@/lib/api';

export default function Player() {
  const { tag } = useLocalSearchParams<{ tag: string }>();
  const [data, setData] = useState<any>(null);
  const [state, setState] = useState<'loading' | 'ok' | 'missing'>('loading');

  useEffect(() => {
    if (!tag) return;
    api.player(String(tag)).then((d) => { setData(d); setState('ok'); }).catch(() => setState('missing'));
  }, [tag]);

  const stats = data?.standing
    ? [['PLAYED', data.standing.played], ['WON', data.standing.won], ['DRAWN', data.standing.drawn], ['LOST', data.standing.lost], ['GD', data.standing.gd], ['PTS', data.standing.points]]
    : [['STATUS', 'PRE-SEASON']];

  return (
    <Screen>
      <View style={{ marginBottom: 20 }}>
        <Pressable onPress={() => router.back()}><Ionicons name="chevron-back" size={24} color={colors.ink3} /></Pressable>
      </View>

      {state === 'loading' && <Loading />}
      {state === 'missing' && (
        <View>
          <Marker>PLAYER</Marker>
          <Text style={{ fontFamily: fonts.display, fontSize: 30, color: colors.ink, textTransform: 'uppercase', marginTop: 12 }}>Not found</Text>
          <Text style={{ color: colors.ink3, marginTop: 8 }}>No registered player matches “{String(tag)}”.</Text>
        </View>
      )}
      {state === 'ok' && data && (
        <>
          <Marker>PLAYER · {data.player.club_code}</Marker>
          <Text style={{ fontFamily: fonts.display, fontSize: 40, color: colors.accentGlow, textTransform: 'uppercase', marginTop: 12 }}>{data.player.gamertag}</Text>
          <Text style={{ fontFamily: fonts.mono, fontSize: 12, letterSpacing: 1, color: colors.ink3, marginTop: 4, marginBottom: 24 }}>{data.player.full_name} · {data.player.club_name}{data.player.city ? ` · ${data.player.city}` : ''}</Text>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', borderWidth: 1, borderColor: colors.line, borderRadius: 6, overflow: 'hidden', marginBottom: 24 }}>
            {stats.map(([k, v], i) => (
              <View key={String(k)} style={{ width: '33.333%', padding: 16, backgroundColor: colors.bg1, borderRightWidth: (i % 3 !== 2) ? 1 : 0, borderBottomWidth: i < stats.length - 3 ? 1 : 0, borderColor: colors.line }}>
                <Text style={{ fontFamily: fonts.mono, fontSize: 9, letterSpacing: 1.5, color: colors.ink3 }}>{k}</Text>
                <Text style={{ fontFamily: fonts.display, fontSize: 30, color: k === 'PTS' ? colors.accentGlow : colors.ink, marginTop: 4 }}>{v}</Text>
              </View>
            ))}
          </View>

          {data.matches?.length > 0 && (
            <>
              <Marker>MATCHES</Marker>
              <View style={{ marginTop: 12, gap: 10 }}>
                {data.matches.map((m: any, i: number) => (
                  <Card key={i} style={{ padding: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{ fontFamily: fonts.mono, fontSize: 10, color: colors.ink3 }}>{m.round}</Text>
                    <Text style={{ fontFamily: fonts.display2, fontSize: 14, color: colors.ink }}>{m.player_a} <Text style={{ color: colors.accentGlow }}>{m.score_a ?? '–'} : {m.score_b ?? '–'}</Text> {m.player_b}</Text>
                  </Card>
                ))}
              </View>
            </>
          )}
        </>
      )}
    </Screen>
  );
}
