# Afya Risk — NCD Screening for Community Health Promoters

> **This repository is superseded by [gondamol/linda-afya](https://github.com/gondamol/linda-afya).**
> Linda Afya is the maintained codebase. It carries everything worth keeping from here (including the public programme site), plus deterministic emergency triage, versioned Supabase migrations with RLS tests and CI. This repo is kept read-only for reference and will be archived.

An offline-first, mobile-first **Progressive Web App** that lets Community Health
Promoters (CHPs) in Kenya screen community members for **Type 2 Diabetes Mellitus
(T2DM)** and **Hypertension / cardiovascular (CVD)** risk using validated,
Kenya-specific instruments.

A product by **Nichodemus Werre Amollo** to support **NCD prevention and
remission** in low- and middle-income settings. It puts validated, point-of-care
risk screening in the hands of CHPs — starting in **Siaya County, Kenya** — and
is designed for national scale via Kenya's ~100,000 CHP workforce.

## Risk instruments (validated, implemented exactly)

| Instrument | Source | Notes |
|---|---|---|
| **Simplified Kenyan FINDRISC** (T2DM) | Mugume et al. 2023, *PLoS One*, doi:10.1371/journal.pone.0276858 | 5 items, max score 18, referral cut-off **≥ 7** (Sn 68.1%, Sp 83.7%, AUC 0.748) |
| **WHO/ISH CVD risk chart** | WHO/ISH Risk Prediction Charts, **AFR E**, Figure 4 (cholesterol *not* measured) | Kenya = sub-region AFR E; 10-year fatal+non-fatal MI/stroke risk |
| **HTN triage** (optional) | ACC/AHA BP categories | Used when a BP device is present |

Scoring is implemented as pure, fully unit-tested functions in
[`src/scoring`](src/scoring). The source citations live in code comments on each
scoring function. **No other cut-offs are used.**

## Key properties

- **Offline-first** — assessments are completed and stored locally (IndexedDB via
  Dexie) with **zero connectivity**, then synced to the cloud when online.
- **Mobile-first** — laid out for 360×640 px; every tap target ≥ 44×44 px.
- **Bilingual** — all patient-facing text has English **and Swahili** strings from
  day one (`src/i18n`).
- **Privacy by design** — Kenya Data Protection Act 2019 + GDPR principles. PII
  (name, phone) is stored separately from clinical records; exports carry the
  **study ID only**. Consent is recorded before any assessment.
- **Interoperable** — assessment output is structured to be **FHIR R4
  `Observation`-compatible** (serialiser in `src/db/fhir.ts`).
- **AI-assisted** — an explainable, offline rules engine (`src/ai/guidance.ts`)
  turns each person's inputs into prioritised, personalised, bilingual guidance;
  an optional server-side LLM layer (`api/guidance.ts`, Claude) enriches it when
  online. Only **de-identified** clinical variables are sent — never name, phone,
  study ID, DOB, or GPS (`src/ai/payload.ts`). When the LLM is unconfigured or
  offline, the deterministic engine is the safety floor.

## Public website & insights (Linda Afya)

The same app serves a small, science-forward **public website** — branded
**Linda Afya** (*Protect health. Detect early. Thrive.*) — for funders, the
Ministry of Health, and the general public. **The site root `/` is the public
landing**; the CHP app lives under `/app` (login at `/login`). Public, no-login
routes:

| Route | Purpose |
|---|---|
| `/` | Landing — the problem in numbers, why Siaya/Kisumu, how it works, the care cascade, what makes it different, how it scales, evidence, and a funder CTA |
| `/science` | The evidence base — each claim linked to a verified peer-reviewed source |
| `/insights` | Public, **de-identified** community insights — aggregate figures with **small-cell suppression** (counts under 10 hidden). Real Supabase feed when configured, else labelled demo data |
| `/docs` | Documentation hub (overview, how it works, instruments, cascade, privacy, interoperability, reminders, deploy, open source) |
| `/screen`, `/library`, `/coach` | Public self-screening, education, and the AI coach |
| `/app` | The CHP app (protected; login at `/login`) |

Framing discipline (enforced in copy and in `docs/`): this is a **screening and
prevention** tool, **not a diagnosis**; remission is **a goal under study, never
a promise**; medication changes must be clinician-guided.

## Documentation

- Public site: `/science`, `/docs`, `/approach` (rendered in the app; not separate repo markdown).
- Interoperability: a downloadable **FHIR R4** bundle and an aggregate **DHIS2/KHIS** push (de-identified counts per ward) — both study-ID/aggregate only, never PII.

  *(Internal working docs — vision, science notes, funding, design — stay local. The repo gitignores all markdown except `README.md`.)*

## Tech stack

React + Vite + TypeScript · Tailwind CSS · Dexie (IndexedDB) · vite-plugin-pwa
(service worker) · Supabase (Postgres) cloud sync · Vitest.

## Getting started

```bash
npm install
npm run dev          # http://localhost:5173
npm test             # 121 unit + integration tests (scoring, FHIR, export, UI)
npm run typecheck    # strict TypeScript check
npm run build        # production build (PWA)
npm run preview      # preview the production build
```

### Testing

- `npm test` — unit coverage of every FINDRISC branch, the 32-case WHO/ISH CVD
  lookup, combined-risk rules, HTN triage, the FHIR serialiser, CSV
  de-identification, and a render-and-persist integration test of the result
  screen.
- `npm run smoke` — headless end-to-end test (run `npm run preview` first): it
  registers a CHP and drives the whole screening at a 360×640 viewport,
  asserting the traffic-light, Swahili messaging, and a clean console.

### Deploy

The repo ships `vercel.json` (Vite framework, SPA rewrites, no-cache on the
service worker) and a `public/_redirects` fallback for Netlify/static hosts —
both free-tier friendly. On Vercel: `vercel --prod` (or import the repo). The
build output is the static `dist/` directory.

### Cloud sync (optional)

The app runs fully offline with no configuration. To enable cloud sync to
Supabase:

1. Copy `.env.example` to `.env`; set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
   (the publishable key), and `VITE_CHP_EMAIL_DOMAIN` (a real domain you control,
   used only as a synthetic sign-in identity — no mail is sent).
2. Apply the SQL migrations in [`supabase/migrations`](supabase/migrations)
   (`0001` → `0002` → … → `0009`, in order) via the Supabase SQL Editor.
3. In **Supabase → Authentication → Email provider, turn OFF "Confirm email"** —
   synthetic addresses can't receive confirmation mail.

### Public self-screening accounts (optional)

The public self-screening app (`/screen`) works fully **local-only** with no
account. To let consumers **create an account** (real email + password) so their
self-screens back up and sync across devices:

1. Apply migration `0009_self_screens.sql` (adds the per-user `self_screens`
   table with strict Row Level Security: `user_id = auth.uid()`).
2. In **Supabase → Authentication → Email**, enable email sign-ups. If you leave
   **"Confirm email" ON**, the app shows a "check your email" step on sign-up; if
   OFF, sign-up signs the person straight in.

Public accounts use the same Supabase Auth pool as CHPs but never touch CHP or
community-member data — RLS scopes each consumer to their own rows. With Supabase
unconfigured, the account UI is hidden and self-screens stay on the device.

### Push re-screen reminders (optional)

To send signed-in consumers a re-screen reminder even when the app is closed:

1. Apply migration `0010_push.sql` (per-user `push_subscriptions` + a dedupe
   marker on `self_screens`).
2. Generate VAPID keys once: `npx web-push generate-vapid-keys`.
3. Set env: `VITE_VAPID_PUBLIC_KEY` (client) and, **server-only** (no `VITE_`),
   `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`,
   `SUPABASE_SERVICE_ROLE_KEY`, and `CRON_SECRET`.
4. The daily Vercel Cron (`vercel.json` → `/api/push/dispatch`) notifies anyone
   whose `next_screen_at` is due. Without these vars the dispatcher returns 503
   and the app still shows its in-app reminder banner.

How sync auth works: each CHP logs in locally with phone + PIN, and the app
transparently signs them into Supabase Auth (`<phone>@<domain>` + a PIN-derived
password) when online. Row Level Security keys on the Supabase user id, and the
sync layer maps each record's `chp_id` to it (`src/db/supabaseAuth.ts`,
`src/db/sync.ts`). Offline, everything still works against the local store.

### AI guidance (optional)

The offline guidance engine always works. To enable the LLM enrichment layer,
set `ANTHROPIC_API_KEY` (and optionally `LLM_MODEL`) in the **server** environment
(e.g. Vercel project settings) — never with a `VITE_` prefix, so it stays out of
the browser bundle. The serverless route `api/guidance.ts` receives only
de-identified clinical variables. Unset → the route returns 503 and the app uses
the offline engine.

## Field-test instructions

1. Open the deployed URL on the CHP's Android phone (Chrome).
2. Tap **"Add to Home screen"** to install the PWA.
3. Log in with the issued phone number + PIN.
4. Enable airplane mode to confirm offline operation, then complete a test
   assessment. It should save and appear in the member list.
5. Re-enable data; confirm the sync indicator clears the queue.

## Licence

[MIT](LICENSE).
