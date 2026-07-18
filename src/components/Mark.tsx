// NexGen "Volt-E" mark — the obsidian tile + satin-gold lightning-E glyph.
import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';

export function Mark({ size = 40 }: { size?: number }) {
  const glyph = 'M26 16 H80 L70 32 H42 V44 H70 L60 60 H42 V70 H74 L64 86 H26 Z';
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.24, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0d0d10', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' }}>
      <Svg width={size * 0.6} height={size * 0.6} viewBox="0 0 100 100">
        <Defs>
          <LinearGradient id="voltE" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#F2DD9C" /><Stop offset="0.42" stopColor="#C79A3A" />
            <Stop offset="0.72" stopColor="#7E5A12" /><Stop offset="1" stopColor="#E7CE86" />
          </LinearGradient>
        </Defs>
        <Path d={glyph} fill="url(#voltE)" />
      </Svg>
    </View>
  );
}
