// Session token storage. On native we can't rely on the browser cookie jar, so
// we persist the session cookie value ourselves and resend it as a Cookie header.
import * as SecureStore from 'expo-secure-store';

const KEY = 'ec_session';
let cache: string | null = null;

export async function getToken(): Promise<string | null> {
  if (cache !== null) return cache;
  cache = (await SecureStore.getItemAsync(KEY)) ?? null;
  return cache;
}

export async function setToken(value: string | null): Promise<void> {
  cache = value;
  if (value) await SecureStore.setItemAsync(KEY, value);
  else await SecureStore.deleteItemAsync(KEY);
}
