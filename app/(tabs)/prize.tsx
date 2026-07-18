// Prize showcase — grand prize + sealed lots.
import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '@/components/Screen';
import { Card, Marker } from '@/components/ui';
import { colors, fonts } from '@/theme';

const SPECS = [['MAKE', 'BYD'], ['MODEL', 'SEAGULL 405KM'], ['YEAR', '2025'], ['RANGE', '405 KM'], ['POWERTRAIN', '100% EV']];
const SEALED = [['02', 'RUNNER-UP', 'Q4 2026'], ['03', 'SEMI-FINALIST', 'Q4 2026'], ['GW', 'GOLDEN BOOT', 'MAR 2027'], ['++', 'GAMEWEEK & SPECIAL', 'ROLLING']];

export default function Prize() {
  return (
    <Screen>
      <Marker>FILE/05 · GRAND PRIZE</Marker>
      <Text style={{ fontFamily: fonts.display, fontSize: 30, color: colors.ink, textTransform: 'uppercase', marginTop: 12, marginBottom: 16, lineHeight: 30 }}>The winner drives home <Text style={{ color: colors.accentGlow, fontStyle: 'italic' }}>a Seagull.</Text></Text>

      <Card style={{ overflow: 'hidden', marginBottom: 24 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 14, borderBottomWidth: 1, borderBottomColor: colors.line }}>
          <Text style={{ fontFamily: fonts.mono, fontSize: 9.5, letterSpacing: 2, color: colors.accentGlow }}>LOT 01 · GRAND PRIZE</Text>
          <Text style={{ fontFamily: fonts.mono, fontSize: 9.5, letterSpacing: 2, color: colors.ink3 }}>EC26 / VEH / 001</Text>
        </View>
        {/* TODO(dev): replace with a real image of the prize car. */}
        <View style={{ height: 150, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg2, borderBottomWidth: 1, borderBottomColor: colors.line }}>
          <Text style={{ fontFamily: fonts.display, fontSize: 44, color: 'rgba(255,255,255,0.06)', fontStyle: 'italic' }}>SEAGULL</Text>
          <Text style={{ fontFamily: fonts.mono, fontSize: 10, letterSpacing: 2, color: colors.ink4, position: 'absolute', bottom: 12 }}>[ VEHICLE PHOTO ]</Text>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {SPECS.map(([k, v], i) => (
            <View key={k} style={{ width: '50%', padding: 14, borderRightWidth: i % 2 === 0 ? 1 : 0, borderBottomWidth: 1, borderColor: colors.line }}>
              <Text style={{ fontFamily: fonts.mono, fontSize: 9, letterSpacing: 2, color: colors.ink3 }}>{k}</Text>
              <Text style={{ fontFamily: fonts.display2, fontSize: 18, color: colors.ink, marginTop: 4 }}>{v}</Text>
            </View>
          ))}
        </View>
        <View style={{ padding: 14, backgroundColor: colors.bg1 }}>
          <Text style={{ fontFamily: fonts.mono, fontSize: 10, letterSpacing: 1, color: colors.ink2 }}>INCLUDED · REGISTRATION · 1Y INSURANCE · CHARGER · DELIVERY</Text>
        </View>
      </Card>

      <Marker>REMAINING LOTS · 4 SEALED</Marker>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 14 }}>
        {SEALED.map(([rank, title, reveal]) => (
          <Card key={rank} style={{ width: '47.5%', padding: 16, gap: 10 }}>
            <Text style={{ fontFamily: fonts.mono, fontSize: 9.5, letterSpacing: 2, color: colors.ink3 }}>PLACE / {rank}</Text>
            <Text style={{ fontFamily: fonts.mono, fontSize: 10.5, letterSpacing: 1.6, color: colors.accentGlow }}>{title}</Text>
            <View style={{ height: 22, backgroundColor: '#000', borderWidth: 1, borderColor: colors.line2, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: 'rgba(255,255,255,0.18)', fontFamily: fonts.mono, fontSize: 10, letterSpacing: 4 }}>▮▮▮▮▮▮</Text>
            </View>
            <Text style={{ fontFamily: fonts.mono, fontSize: 9, letterSpacing: 1.5, color: colors.ink3 }}>REVEAL · {reveal}</Text>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
