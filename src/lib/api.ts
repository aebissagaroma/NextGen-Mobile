// Thin API client for the ELECTROCUP Next.js backend.
//
// Auth note (IMPORTANT for the backend dev): the web backend sets an httpOnly
// `ec_session` cookie and reads it via next/headers. React Native's fetch does
// not persist cookies, so this client:
//   1. sends the stored session value back as a `Cookie: ec_session=...` header, and
//   2. tries to capture a fresh cookie from the response `set-cookie` header.
// Capturing set-cookie is unreliable on native. RECOMMENDED backend tweak:
// have /api/auth/otp/verify ALSO return `{ token }` in the JSON body, then call
// api.saveToken(token) here. See TODO below. Until then, dev-mode still works
// because the OTP code is returned in the response.
import { getToken, setToken } from './session';

const BASE = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(init.headers as Record<string, string>),
  };
  if (token) headers['Cookie'] = `ec_session=${token}`;

  const res = await fetch(`${BASE}${path}`, { ...init, headers });

  // Best-effort: capture a session cookie the server set on this response.
  const setCookie = (res.headers as any).get?.('set-cookie');
  if (setCookie) {
    const m = /ec_session=([^;]+)/.exec(setCookie);
    if (m) await setToken(m[1]);
  }

  const text = await res.text();
  const data = text ? JSON.parse(text) : {};
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data as T;
}

export const api = {
  base: BASE,
  // Auth
  requestOtp: (email: string) => request<{ ok: boolean; email: string; devCode: string | null }>('/api/auth/otp/request', { method: 'POST', body: JSON.stringify({ email }) }),
  verifyOtp: async (email: string, code: string) => {
    const r = await request<{ ok: boolean; token?: string }>('/api/auth/otp/verify', { method: 'POST', body: JSON.stringify({ email, code }) });
    // TODO(backend): return `token` from verify so native has a reliable session.
    if (r.token) await setToken(r.token);
    return r;
  },
  me: () => request<{ user: { id: string; email: string } | null }>('/api/auth/me'),
  logout: async () => { await request('/api/auth/logout', { method: 'POST' }); await setToken(null); },
  saveToken: setToken,
  // Data
  clubs: () => request<{ clubs: { code: string; name: string; city: string; regs: number }[] }>('/api/clubs'),
  register: (body: Record<string, unknown>) => request<{ ok: boolean; id: string }>('/api/register', { method: 'POST', body: JSON.stringify(body) }),
  myRegistrations: () => request<{ registrations: any[] }>('/api/register'),
  brackets: (club: string) => request<{ matches: any[] }>(`/api/brackets?club=${club}`),
  standings: () => request<{ standings: any[] }>('/api/standings'),
  player: (tag: string) => request<{ player: any; standing: any; matches: any[] }>(`/api/players/${encodeURIComponent(tag)}`),
};
