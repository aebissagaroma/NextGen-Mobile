// Static club list (mirrors the web app's data). Live counts come from the API.
export interface Club { code: string; name: string; city: string; }
export const CLUBS: Club[] = [
  { code: 'MCI', name: 'Manchester City', city: 'Manchester' },
  { code: 'ARS', name: 'Arsenal', city: 'London' },
  { code: 'LIV', name: 'Liverpool', city: 'Liverpool' },
  { code: 'MUN', name: 'Manchester United', city: 'Manchester' },
  { code: 'CHE', name: 'Chelsea', city: 'London' },
  { code: 'TOT', name: 'Tottenham Hotspur', city: 'London' },
  { code: 'NEW', name: 'Newcastle United', city: 'Newcastle' },
  { code: 'AVL', name: 'Aston Villa', city: 'Birmingham' },
  { code: 'WHU', name: 'West Ham United', city: 'London' },
  { code: 'BHA', name: 'Brighton & Hove Albion', city: 'Brighton' },
  { code: 'CRY', name: 'Crystal Palace', city: 'London' },
  { code: 'FUL', name: 'Fulham', city: 'London' },
  { code: 'BRE', name: 'Brentford', city: 'London' },
  { code: 'EVE', name: 'Everton', city: 'Liverpool' },
  { code: 'WOL', name: 'Wolverhampton', city: 'Wolverhampton' },
  { code: 'NFO', name: 'Nottingham Forest', city: 'Nottingham' },
  { code: 'BOU', name: 'AFC Bournemouth', city: 'Bournemouth' },
  { code: 'LEI', name: 'Leicester City', city: 'Leicester' },
  { code: 'IPS', name: 'Ipswich Town', city: 'Ipswich' },
  { code: 'SOU', name: 'Southampton', city: 'Southampton' },
];

export const DRAFT_DAY = new Date('2026-07-18T19:00:00+03:00').getTime();

export interface TimelinePhase { phase: string; date: string; note: string; state: 'live' | 'upcoming'; }
export const TIMELINE: TimelinePhase[] = [
  { phase: 'Announcement', date: 'MAY 09, 2026', note: 'Public reveal', state: 'live' },
  { phase: 'Registration', date: 'JUN 01 — JUL 04', note: '20 brackets · 500 ETB', state: 'upcoming' },
  { phase: 'Bracket Draw', date: 'JUL 05, 2026', note: 'Seeded by ELO · streamed', state: 'upcoming' },
  { phase: 'Qualifiers', date: 'JUL 11 — JUL 17', note: '20 winners surface', state: 'upcoming' },
  { phase: 'Draft Day', date: 'JUL 18, 2026', note: 'Host venue · Addis Ababa', state: 'upcoming' },
  { phase: 'Gameweek 1', date: 'AUG 15, 2026', note: '190 fixtures · 38 weeks', state: 'upcoming' },
  { phase: 'Cup Final', date: 'MAY 30, 2027', note: 'Host venue · Addis Ababa', state: 'upcoming' },
];

// Sample notifications feed. TODO(dev): replace with a real /api/notifications feed.
export interface Notice { id: string; kind: 'live' | 'info' | 'prize'; title: string; body: string; time: string; }
export const NOTIFICATIONS: Notice[] = [
  { id: '1', kind: 'info', title: 'Registration is open', body: 'Pick a club and enter its qualifier bracket before 04 July.', time: '2h ago' },
  { id: '2', kind: 'prize', title: 'Grand prize confirmed', body: 'A 2025 BYD Seagull 405KM goes to the champion.', time: '1d ago' },
  { id: '3', kind: 'live', title: 'Draft Day set', body: 'The live bracket draw broadcasts 05 July 2026.', time: '3d ago' },
];
