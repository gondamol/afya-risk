# Afya Risk — NCD Screening for Community Health Promoters

An offline-first, mobile-first **Progressive Web App** that lets Community Health
Promoters (CHPs) in Kenya screen community members for **Type 2 Diabetes Mellitus
(T2DM)** and **Hypertension / cardiovascular (CVD)** risk using validated,
Kenya-specific instruments.

Built as a core deliverable of the PhD research of **Nichodemus Werre Amollo**
(JOOUST — Jaramogi Oginga Odinga University of Science and Technology), anchored
in a DANIDA-funded NCD project in **Siaya County, Kenya**, and designed for
national scale via Kenya's ~100,000 CHP workforce.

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

## Tech stack

React + Vite + TypeScript · Tailwind CSS · Dexie (IndexedDB) · vite-plugin-pwa
(service worker) · Supabase (Postgres) cloud sync · Vitest.

## Getting started

```bash
npm install
npm run dev          # http://localhost:5173
npm test             # run the scoring unit tests
npm run build        # production build (PWA)
npm run preview      # preview the production build
```

### Cloud sync (optional)

The app runs fully offline with no configuration. To enable cloud sync to
Supabase, copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and
`VITE_SUPABASE_ANON_KEY`, then apply the SQL migrations in
[`supabase/migrations`](supabase/migrations).

## Field-test instructions

1. Open the deployed URL on the CHP's Android phone (Chrome).
2. Tap **"Add to Home screen"** to install the PWA.
3. Log in with the issued phone number + PIN.
4. Enable airplane mode to confirm offline operation, then complete a test
   assessment. It should save and appear in the member list.
5. Re-enable data; confirm the sync indicator clears the queue.

## Licence

[MIT](LICENSE).
