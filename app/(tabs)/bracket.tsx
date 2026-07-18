// Live bracket viewer — club chips + rounds (empty until drawn on 05 Jul 2026).
import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { Screen } from '@/components/Screen';
import { Card, Loading, Marker } from '@/components/ui';
import { colors, fonts } from '@/theme';
import { CLUBS } from '@/data';
import { api } from '@/lib/api';

const ROUND_ORDER = ['RD256', 'RD64', 'RD16', 'QF', 'FINAL'];
const ROUND_LABEL: Record<string, string> = { RD256: 'Round of 256', RD64: 'Round of 64', RD16: 'Round of 16', QF: 'Quarter-finals', FINAL: 'Final' };

export default function Bracket() {
  const [club, setClub] = useState('MCI');
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.brackets(club).then((d) => setMatches(d.matches)).catch(() => setMatches([])).finally(() => setLoading(false));
  }, [club]);

  const byRound = ROUND_ORDER.map((r) => ({ round: r, items: matches.filter((m) => m.round === r).sort((a, b) => a.slot - b.slot) })).filter((g) => g.items.length);

  return (
    <Screen scroll={false}>
      <Marker>FILE/04 · BRACKETS</Marker>
      <Text style={{ fontFamily: fonts.display, fontSize: 30, color: colors.ink, textTransform: 'uppercase', marginTop: 12, marginBottom: 16 }}>Qualifier <Text style={{ color: colors.accentGlow }}>Brackets</Text></Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, marginBottom: 16 }} contentContainerStyle={{ gap: 8, paddingRight: 20 }}>
        {CLUBS.map((c) => {
          const on = c.code === club;
          return (
            <Pressable key={c.code} onPress={() => setClub(c.code)} style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 2, borderWidth: 1, borderColor: on ? colors.accent : colors.line2, backgroundColor: on ? 'rgba(199,154,58,0.1)' : colors.bg1 }}>
              <Text style={{ fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1, color: on ? colors.accentGlow : colors.ink3 }}>{c.code}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {loading ? <Loading /> : byRound.length === 0 ? (
        <Card style={{ padding: 32, alignItems: 'center', gap: 12, marginTop: 8 }}>
          <Text style={{ fontFamily: fonts.mono, fontSize: 10, letterSpacing: 2.5, color: colors.accentGlow }}>NOT YET DRAWN</Text>
          <Text style={{ fontFamily: fonts.display, fontSize: 26, color: colors.ink, textAlign: 'center', textTransform: 'uppercase' }}>{CLUBS.find((c) => c.code === club)?.name}</Text>
          <Text style={{ fontFamily: fonts.display, fontSize: 22, color: colors.ink3, fontStyle: 'italic' }}>Draws 05 Jul 2026</Text>
          <Text style={{ color: colors.ink2, fontSize: 13.5, textAlign: 'center', lineHeight: 20 }}>Seeded by ELO and drawn on the live broadcast. Register to claim a spot in this bracket.</Text>
        </Card>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 16, paddingRight: 20 }}>
          {byRound.map((g) => (
            <View key={g.round} style={{ width: 220, gap: 12 }}>
              <Text style={{ fontFamily: fonts.mono, fontSize: 10, letterSpacing: 2, color: colors.accentGlow }}>{ROUND_LABEL[g.round]}</Text>
              {g.items.map((m) => (
                <Card key={m.id} style={{ overflow: 'hidden' }}>
                  {[['a', m.player_a, m.score_a], ['b', m.player_b, m.score_b]].map(([side, name, score]: any, idx) => (
                    <View key={idx} style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 12, borderTopWidth: idx ? 1 : 0, borderTopColor: colors.line }}>
                      <Text style={{ fontFamily: fonts.display2, fontSize: 14, color: m.winner === side ? colors.ink : colors.ink3, fontWeight: m.winner === side ? '700' : '400' }}>{name || 'TBD'}</Text>
                      <Text style={{ fontFamily: fonts.mono, fontSize: 13, color: colors.ink2 }}>{score ?? '–'}</Text>
                    </View>
                  ))}
                </Card>
              ))}
            </View>
          ))}
        </ScrollView>
      )}
    </Screen>
  );
}
