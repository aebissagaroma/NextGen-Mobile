// Design tokens — mirrors the website's Obsidian / satin-gold system.
import { Platform } from 'react-native';

export const colors = {
  bg: '#060607', bg1: '#0C0B0A', bg2: '#131110', bg3: '#1B1815',
  line: 'rgba(255,255,255,0.07)', line2: 'rgba(255,255,255,0.13)', lineStrong: 'rgba(255,255,255,0.22)',
  ink: '#F4F6FB', ink2: '#B7BECF', ink3: '#7B8398', ink4: '#525A6F',
  accent: '#C79A3A', accentGlow: '#F2DD9C', accentDeep: '#7E5A12', accentInk: '#120E05',
  accent2: '#B8912F', accent3: '#E7CE86',
  hot: '#FF5A3C', warm: '#F5A623', cool: '#6FE7C5',
};

// Loaded in app/_layout.tsx via @expo-google-fonts. Body/mono fall back to the
// platform default; the display face is Saira Condensed to match the site.
export const fonts = {
  display: 'SairaCondensed_800ExtraBold',
  display700: 'SairaCondensed_700Bold',
  display2: 'Saira_800ExtraBold',
  body: Platform.select({ ios: 'System', android: 'sans-serif', default: 'System' }) as string,
  mono: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }) as string,
};

export const radius = { sm: 2, md: 6, lg: 14, pill: 999 };
export const space = (n: number) => n * 4;

// Common text presets.
export const type = {
  eyebrow: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 2, color: colors.ink3 },
  eyebrowAccent: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 2, color: colors.accentGlow },
  mono: { fontFamily: fonts.mono, color: colors.ink2 },
};
