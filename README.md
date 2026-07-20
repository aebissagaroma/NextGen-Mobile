# ELECTROCUP 26 — Mobile App (Expo / React Native)

The mobile companion to the ELECTROCUP platform. Players register for club
qualifiers by email-OTP, follow live brackets and the league table, view player
profiles, browse the prize showcase, and get alerts. Fans can browse everything
without an account. Built with **Expo (SDK 54) + expo-router + TypeScript**, iOS + Android.

It talks to the **same backend** as the website (the `electrocup/` Next.js repo)
— no separate API. Point `EXPO_PUBLIC_API_URL` at that server.

---

## Deployment

Building and distributing the app (Expo Go, EAS APK/TestFlight, store submission)
is documented in **[`DEPLOYMENT.md`](./DEPLOYMENT.md)**. Deploy the backend first —
see `electrocup/DEPLOYMENT.md`.

---

## Run it

```bash
npm install
cp .env.example .env            # set EXPO_PUBLIC_API_URL to your running backend
npx expo start                  # press i (iOS), a (Android), or scan in Expo Go
```

The backend (`electrocup/`) must be running and reachable:
- iOS simulator → `http://localhost:3000`
- Android emulator → `http://10.0.2.2:3000`
- Physical device (Expo Go) → `http://<your-computer-LAN-ip>:3000`

In dev the OTP code isn't texted — it comes back in the response and the
onboarding screen shows it (matches the web backend's dev mode).

---

## Structure (expo-router file-based routing)

```
app/
├─ _layout.tsx            # fonts, AuthProvider, root stack
├─ index.tsx             # session check → redirects into tabs
├─ onboarding.tsx        # phone → OTP verification
├─ (tabs)/
│  ├─ _layout.tsx        # bottom tab bar (Home · Bracket · Table · Prize · Alerts)
│  ├─ index.tsx          # Home: countdown, quick actions, timeline, my-entry teaser
│  ├─ bracket.tsx        # live bracket viewer (per club)
│  ├─ standings.tsx      # league table
│  ├─ prize.tsx          # grand prize + sealed lots
│  └─ notifications.tsx  # alerts feed
├─ register.tsx          # register for a club bracket (modal; auth-gated)
├─ my-entry.tsx          # my entries, status, schedule
└─ player/[tag].tsx      # player profile
src/
├─ theme.ts              # obsidian + satin-gold tokens, fonts
├─ data.ts               # static club list, timeline, sample notifications
├─ lib/api.ts            # fetch client for the Next backend
├─ lib/session.ts        # SecureStore token persistence
├─ context/AuthContext.tsx
└─ components/           # Mark (SVG), Screen, ui (Button/Card/Field/Tag/…)
```

---

## Screens

| Screen         | Route              | Notes                                             |
|----------------|--------------------|---------------------------------------------------|
| Onboarding     | `/onboarding`      | Phone → 6-digit OTP; creates the session          |
| Home           | `/(tabs)`          | Countdown, quick actions, timeline, entry teaser  |
| Register       | `/register`        | Club chips, platform, details; auth-gated         |
| My Entry       | `/my-entry`        | The player's registrations + status + sign-out    |
| Live Bracket   | `/(tabs)/bracket`  | Per-club knockout; empty until drawn 05 Jul 2026  |
| Standings      | `/(tabs)/standings`| League table → tap a row for a profile            |
| Player profile | `/player/[tag]`    | Stats + matches                                   |
| Prize          | `/(tabs)/prize`    | Grand prize + sealed lots                          |
| Notifications  | `/(tabs)/notifications` | Alerts feed (sample data — see TODO)         |

---

## What YOU (the developer) still own — search for `TODO`

1. **Native session token.** RN fetch doesn't persist cookies. `src/lib/api.ts`
   sends the stored `ec_session` value back as a `Cookie` header and tries to
   read `set-cookie` from responses (unreliable on native). **Recommended:** have
   the backend's `/api/auth/otp/verify` also return `{ token }` in the JSON body;
   the client already calls `api.saveToken(token)` when present. A one-line
   backend change makes native auth rock-solid.
2. **Notifications.** `notifications.tsx` renders sample data from `src/data.ts`.
   Add a real `/api/notifications` endpoint and wire push via `expo-notifications`.
3. **Registration fields.** Mirror whatever the backend's `RegistrationInput`
   ends up being (date of birth / 16+, EA·PSN·Xbox ID, jersey name, rules
   acceptance). Field stubs + a `TODO` are in `register.tsx`.
4. **Real imagery.** The prize car and any hero art use placeholders — drop in
   real images.
5. **App icons.** `assets/*.png` are generated placeholders (obsidian tile +
   gold mark). Replace with final brand art before store submission.

---

## Design

Obsidian (`#060607`) surfaces, satin-gold (`#C79A3A` / `#F2DD9C`) accents,
Saira Condensed display + monospace labels — matched to the website. Tokens live
in `src/theme.ts`; the NexGen "Volt-E" mark is drawn with `react-native-svg` in
`src/components/Mark.tsx`.
