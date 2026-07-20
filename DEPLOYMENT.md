# ELECTROCUP 26 — Mobile Deployment

Deploy / distribution guide for the **Expo (React Native) app**
(`electrocup-mobile/`). The app has **no backend of its own** — it talks to the
Next.js web app. Deploy that first: see
[`electrocup/DEPLOYMENT.md`](../electrocup/DEPLOYMENT.md).

- **Framework:** Expo **SDK 54** · expo-router · TypeScript · iOS + Android
- **Node:** 20.x

---

## 1. How a mobile app "deploys"

Unlike the website, a mobile app isn't hosted at a URL — it's **built** into
installable packages and delivered one of three ways:

| Path | What it is | Cost | Use for |
|------|-----------|------|---------|
| **Expo Go** | Run the JS in the Expo Go sandbox app; scan a QR | free | dev + quick preview (**current setup**) |
| **EAS Build – preview** | A real installable **APK** (Android) / **TestFlight** (iOS) | free tier / Apple $99·yr | internal testing, soft launch |
| **EAS Build – submit** | Google Play + Apple App Store listings | Play $25 once · Apple $99·yr | public launch |

This guide covers all three. The one constant: **point the app at your deployed
backend** (§2) before building/sharing.

---

## 2. Point the app at the backend

The app reads one env var, `EXPO_PUBLIC_API_URL`, from `.env`:

```bash
cp .env.example .env
# then edit .env:
EXPO_PUBLIC_API_URL=https://<your-project>.vercel.app
```

> ⚠️ `EXPO_PUBLIC_*` values are **inlined at build/bundle time**, not read at
> runtime. If you change the URL you must restart `expo start` (dev) or rebuild
> (EAS). For local backend testing the value differs by target:
> - iOS simulator → `http://localhost:3000`
> - Android emulator → `http://10.0.2.2:3000`
> - Physical device in Expo Go → `http://<your-Mac-LAN-ip>:3000`
> - **Production → your Vercel URL** (works from anywhere, no same-Wi-Fi needed).

Auth note: the backend's `/api/auth/otp/verify` returns a `token` in the JSON
body, which the app stores in `expo-secure-store` and resends as a `Cookie`
header (`src/lib/api.ts`). This is how the native session persists — no extra
config needed.

---

## 3. Prerequisites

```bash
npm install
```

- **Watchman** is required on macOS — without it Metro crashes with
  `EMFILE: too many open files`. Install once: `brew install watchman`.
- **Expo account** (free) for any EAS build: create at
  [expo.dev](https://expo.dev). Expo Go itself needs no account.

---

## 4. Option A — Expo Go (current)

Fastest way to run and share for testing. **Requires the project's Expo SDK to
match the installed Expo Go** — this repo is on **SDK 54**, so a current Expo Go
opens it directly. (An older SDK 51 build would *not* open in today's Expo Go —
that's why the project was upgraded.)

```bash
npx expo start
```

- **iOS:** open the **Camera** app, point at the QR → opens in Expo Go.
  (iOS can't paste `exp://` URLs manually; you need the QR.)
- **Android:** scan the QR from inside the **Expo Go** app, or enter
  `exp://<host>:8081` manually.
- Phone and computer must be on the **same Wi-Fi** *only if* the backend URL is a
  LAN address. With the Vercel URL, any network works.

---

## 5. Option B — EAS Build (installable APK / TestFlight)

For a real app you can hand to testers without the Expo Go sandbox.

```bash
npm i -g eas-cli
eas login
eas build:configure          # creates eas.json (first time)
```

**Android APK — no store, shareable link, works today:**
```bash
eas build -p android --profile preview
```
EAS returns a download URL for an `.apk` anyone can sideload.

**iOS via TestFlight — needs an Apple Developer account ($99/yr):**
```bash
eas build -p ios --profile preview
```
Then distribute through TestFlight.

> Make sure `.env` has the **production** `EXPO_PUBLIC_API_URL` before building —
> the value is baked into the binary. For CI/EAS, set it as an EAS environment
> variable or secret instead of relying on the local `.env`.

---

## 6. Option C — Submit to the stores (public launch)

After a successful build:

```bash
eas submit -p android         # Google Play  (one-time $25 dev account)
eas submit -p ios             # Apple App Store ($99/yr dev account)
```

App identity is already set in `app.json`:
- name **ELECTROCUP 26**, slug `electrocup-mobile`, scheme `electrocup`
- bundle id / package `com.nexgenplc.electrocup`
- icons/splash in `assets/`

Store listings (screenshots, description, privacy policy URL, age rating) are
completed in the Google Play Console / App Store Connect.

---

## 7. Updating a live app (OTA)

For JS-only changes after a store release, push over-the-air updates without a
new store review:

```bash
eas update --branch production --message "copy tweak"
```

(Native changes — new SDK, added native modules — still require a fresh build.)

---

## 8. Troubleshooting

| Symptom | Cause / fix |
|---------|-------------|
| `EMFILE: too many open files, watch` | Install Watchman: `brew install watchman`, restart `expo start`. |
| "Project is incompatible with this version of Expo Go" | Expo Go is newer than the project SDK — upgrade the project (`npx expo install expo@^<sdk>` + `npx expo install --fix`). This repo is already on SDK 54. |
| App loads but all data calls fail | `EXPO_PUBLIC_API_URL` wrong or backend down. Physical device can't reach `localhost` — use the LAN IP or the Vercel URL. Restart Metro after editing `.env`. |
| Login "works" but session doesn't stick | Backend must return `token` from `/api/auth/otp/verify` (it does as of the current backend). |
| Stale bundle after dependency changes | `npx expo start --clear`. |

---

## 9. Release checklist

- [ ] Web backend deployed and reachable (Vercel), SMTP configured so OTP emails send
- [ ] `EXPO_PUBLIC_API_URL` set to the production Vercel URL
- [ ] `app.json` version bumped
- [ ] `npx expo start` smoke test (onboarding → OTP → register → my-entry)
- [ ] EAS build for the target platform(s)
- [ ] (public) store listings complete, then `eas submit`
