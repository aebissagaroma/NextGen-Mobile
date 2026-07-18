// Notifications feed. TODO(dev): wire a real /api/notifications endpoint +
// push (expo-notifications). Currently renders sample data from src/data.ts.
import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components/Screen';
import { Card, Marker } from '@/components/ui';
import { colors, fonts } from '@/theme';
import { NOTIFICATIONS, Notice } from '@/data';

const ICON: Record<Notice['kind'], any> = { live: 'radio-outline', info: 'information-circle-outline', prize: 'trophy-outline' };

export default function Notifications() {
  return (
    <Screen>
      <Marker>FILE/10 · ALERTS</Marker>
      <Text style={{ fontFamily: fonts.display, fontSize: 30, color: colors.ink, textTransform: 'uppercase', marginTop: 12, marginBottom: 20 }}>Notifications</Text>
      <View style={{ gap: 12 }}>
        {NOTIFICATIONS.map((n) => (
          <Card key={n.id} style={{ padding: 16, flexDirection: 'row', gap: 14 }}>
            <View style={{ width: 38, height: 38, borderRadius: 6, backgroundColor: colors.bg2, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.line2 }}>
              <Ionicons name={ICON[n.kind]} size={18} color={colors.accentGlow} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontFamily: fonts.display2, fontSize: 15, color: colors.ink }}>{n.title}</Text>
                <Text style={{ fontFamily: fonts.mono, fontSize: 9.5, color: colors.ink4 }}>{n.time}</Text>
              </View>
              <Text style={{ color: colors.ink2, fontSize: 13, lineHeight: 19, marginTop: 4 }}>{n.body}</Text>
            </View>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
