# Royals Pitch Tracker

A live pitch-by-pitch scoring and analytics app for the Guelph Royals, built to replace the clipboard-and-spreadsheet workflow the team used to chart games.

A scorer sits in the stands and records every pitch as it happens — type, location in the strike zone, outcome, count, baserunners, quality of contact — and the app exports a CSV that drops straight into the coaching staff's existing analysis sheet. It is a single-operator tool used under real time pressure: a pitch arrives every fifteen seconds, and anything that takes more than two taps is too slow.

---

## Why it's built the way it is

Scoring a live game puts unusual constraints on an interface, and most of the interesting decisions here come from them.

**Every pitch is two taps.** The primary interaction is a click on the strike-zone SVG to place the pitch, then a click on the placed dot to open a modal that walks pitch type → outcome → ball-in-play → quality of contact. Only the views a given pitch actually needs are shown; a called strike never sees the quality-of-contact screen.

**The browser will be refreshed mid-game.** Phones sleep, tabs get dropped, batteries die. Rather than hold game state in a store that evaporates, the app reconstructs it from the last row in the database: inning, count, outs, runners, batting order position, current pitcher and the pitch sequence of the at-bat in progress are all derived from pitch history on load. Closing the tab in the fourth inning and reopening it costs nothing.

**Baseball's rules are messy, so they're isolated.** `src/lib/autoAdvance.js` is a pure module that takes a count and an outcome and returns the resulting count, whether the plate appearance ended, and how many outs were added. Keeping it free of React made the edge cases — dropped third strikes, fielder's choices, sacrifice flies, foul balls with two strikes — testable by reading rather than by clicking through a game.

**Counting rows client-side doesn't scale.** The dashboard originally pulled every pitch in the league to show per-game totals, which silently truncated once the season's rows passed Supabase's response cap. It now reads `game_pitch_summary`, a `security_invoker` view that aggregates in Postgres, so the counts stay correct no matter how large the table grows.

**Real lineups are untidy.** Pinch hitters attach to a batting-order slot rather than replacing a player outright, so the lineup keeps showing who was replaced. Switch hitters default to the opposite side of the pitcher's hand each at-bat but can be overridden. A pitcher is remembered per team across half-inning flips. A batter typed in free-form mid-game is auto-registered to the roster. The scorer should never have to stop and fix data entry while play is live.

---

## Features

**Live scoring**
- Clickable strike-zone plot storing normalised pitch coordinates, colour-coded by pitch type, with the current at-bat's previous pitches shown as ghost dots
- Twelve pitch types, thirty-plus outcomes, quality-of-contact and spray-direction tagging
- Interactive base diamond — tap a base to toggle a runner for the situations auto-advance can't infer
- Automatic count, out and runner advancement with a half-inning flip confirmation that asks who leads off next
- Field events (pickoffs, caught stealing) logged as rows without consuming a pitch
- Stopwatch for pitcher time-to-plate, surfaced only with a runner on first
- Undo, live pitcher stat line (pitches, strike %, walks, strikeouts), in-game roster editor with drag-to-reorder

**Around the game**
- Dashboard of all games with sorting, status filters and per-game pitch and inning counts
- Full pitch log with inline editing of all 26 fields
- CSV export matching the staff's existing sheet, including switch-hitter resolution and spreadsheet-safe formatting of counts and runner codes
- Weekly schedule that admins build as a draft and publish to the team, with per-game scorer assignment
- Teams joined by code, usernames, light and dark themes

---

## Tech stack

| | |
|---|---|
| Frontend | React 19, Vite, React Router 7 |
| Styling | CSS Modules with a CSS-variable design-token layer (light/dark) |
| Backend | Supabase — Postgres, Auth, Row Level Security |
| Export | PapaParse |
| Hosting | Vercel |

No component library and no state-management dependency: the UI is hand-built SVG and CSS, and state is React's own.

---

## Running it locally

Requires Node 20.19+ (developed on 26.x).

```bash
git clone https://github.com/<your-username>/royals-pitch-tracker.git
cd royals-pitch-tracker
npm install
cp .env.example .env
```

Fill in `.env` with the URL and anon key from your Supabase project (Project Settings → API), then:

```bash
npm run dev
```

### Database

The app needs a Supabase project with the schema applied. In the SQL editor, run the files in `supabase/` in filename order — they create the tables, row-level security policies, the pitch-summary view, team membership and the weekly schedule.

Admin rights live in `profiles.is_admin`. Sign in once so your profile row is created, then promote yourself:

```sql
update public.profiles set is_admin = true where email = 'you@example.com';
```

Setting `VITE_ADMIN_CODE` in `.env` additionally lets you unlock admin from the Profile page. No credentials or email addresses are committed to this repository.

---

## Project structure

```
src/
├── components/     StrikeZone, BaseDiamond, PitchTypeButtons, modals, Toast
├── lib/
│   ├── autoAdvance.js   count/out/runner rules — pure, no React
│   ├── exportCsv.js     CSV generation against the staff sheet's column order
│   ├── profile.js       auth profile + admin resolution
│   ├── teams.js         team membership and join-by-code
│   └── week.js          Monday-based week maths, timezone-safe
├── pages/
│   ├── LiveScoring.jsx  the scoring interface
│   ├── Dashboard.jsx    game list, upcoming and in-progress
│   ├── GameLog.jsx      full pitch table with inline editing
│   ├── Schedule.jsx     weekly draft/publish schedule
│   ├── NewGame.jsx      game creation and roster builder
│   └── Profile.jsx      username, theme, admin, team
└── styles/global.css    design tokens
```

---

## Known limitations

Honest list of what I'd address next:

- **No automated tests.** `autoAdvance.js` is pure and the obvious first target — the rules engine is where a regression would quietly corrupt a season of data.
- **Two CSV exporters.** `lib/exportCsv.js` and a second implementation inside `LiveScoring.jsx` duplicate the column mapping and have drifted apart.
- **`LiveScoring.jsx` is 2,000 lines.** It grew organically during a season and wants splitting into the scoring surface, the roster manager and the game-state reducer.
- **Lint debt** from a React Hooks plugin upgrade — mostly `setState` in effects, flagged but not yet resolved.
- **Single bundle, ~580 kB.** Route-level code splitting would get the first paint down meaningfully.
