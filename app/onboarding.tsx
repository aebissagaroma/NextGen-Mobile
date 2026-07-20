// Onboarding — email → OTP verification. Reached from Home when a fan taps
// "Register" or "Sign in" without a session.
import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Mark } from '@/components/Mark';
import { Button, Field, Label, Marker, SectionTitle } from '@/components/ui';
import { colors, fonts } from '@/theme';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export default function Onboarding() {
  const { refresh } = useAuth();
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [devCode, setDevCode] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function send() {
    setBusy(true); setErr(null);
    try { const r = await api.requestOtp(email); setEmail(r.email); setDevCode(r.devCode); setStep('otp'); }
    catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  }
  async function verify() {
    setBusy(true); setErr(null);
    try { await api.verifyOtp(email, code); await refresh(); router.replace('/(tabs)'); }
    catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  }

  return (
    <Screen>
      <View style={{ alignItems: 'center', marginTop: 24, marginBottom: 32 }}>
        <Mark size={64} />
        <Text style={{ fontFamily: fonts.mono, fontSize: 9, letterSpacing: 3, color: colors.ink3, marginTop: 14 }}>NEXGEN PLC</Text>
        <Text style={{ fontFamily: fonts.display, fontSize: 22, color: colors.ink, letterSpacing: 1, marginTop: 4 }}>ELECTROCUP <Text style={{ color: colors.accentGlow }}>26</Text></Text>
      </View>

      <Marker>{step === 'email' ? 'ENTER · STEP 01' : 'VERIFY · STEP 02'}</Marker>
      <View style={{ marginTop: 12, marginBottom: 24 }}>
        <SectionTitle>{step === 'email' ? 'SIGN IN' : 'ENTER CODE'}</SectionTitle>
      </View>

      {step === 'email' ? (
        <View style={{ gap: 18 }}>
          <View>
            <Label>Email address</Label>
            <Field value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} autoFocus />
          </View>
          {err && <Text style={{ color: '#FFC7BC', fontSize: 13 }}>{err}</Text>}
          <Button title={busy ? 'Sending…' : 'Send code →'} onPress={send} disabled={busy || !email.includes('@')} />
          <Text style={{ fontFamily: fonts.mono, fontSize: 10.5, color: colors.ink4, letterSpacing: 0.5 }}>We&apos;ll email you a 6-digit verification code.</Text>
        </View>
      ) : (
        <View style={{ gap: 18 }}>
          {devCode && <Text style={{ color: colors.cool, fontSize: 13 }}>Dev mode — your code is {devCode}</Text>}
          <View>
            <Label>Code sent to {email}</Label>
            <Field value={code} onChangeText={setCode} placeholder="••••••" keyboardType="number-pad" maxLength={6} autoFocus style={{ letterSpacing: 8, fontFamily: fonts.mono }} />
          </View>
          {err && <Text style={{ color: '#FFC7BC', fontSize: 13 }}>{err}</Text>}
          <Button title={busy ? 'Verifying…' : 'Verify →'} onPress={verify} disabled={busy || code.length < 6} />
          <Button title="Change email" variant="ghost" onPress={() => setStep('email')} />
        </View>
      )}
    </Screen>
  );
}
