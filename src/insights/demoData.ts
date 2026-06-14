// Public insights dashboard data. The /insights page is public (no login), so a
// fresh visitor's device has no cohort to show — we render a clearly-labelled,
// de-identified DEMO dataset of realistic Siaya/Kisumu figures until a governed
// real-data aggregate feed is approved (see docs/DATA_GOVERNANCE.md). All public
// figures obey SMALL-CELL SUPPRESSION: any per-ward count below MIN_CELL is
// hidden to prevent re-identification.

/** Minimum cell size for any published per-ward count (Kenya DPA 2019 posture). */
export const MIN_CELL = 10

/** Suppress a small cell: returns null when n < MIN_CELL, else n. */
export function suppress(n: number): number | null {
  return n < MIN_CELL ? null : n
}

export interface DemoWard {
  ward: string
  subCounty: string
  screened: number
  elevated: number
  high: number
  referred: number
  linked: number
  treated: number
  controlled: number
  remission: number
}

// Illustrative figures only — NOT real patient data. Internally consistent: the
// cascade is monotonic per ward (screened >= referred >= linked >= treated >=
// controlled) and elevated + high <= screened. "Sega" is intentionally tiny to
// demonstrate small-cell suppression in the ward tiles.
export const DEMO_WARDS: DemoWard[] = [
  { ward: 'Karemo', subCounty: 'Alego Usonga', screened: 820, elevated: 150, high: 85, referred: 210, linked: 160, treated: 120, controlled: 64, remission: 9 },
  { ward: "Nyang'oma", subCounty: 'Bondo', screened: 610, elevated: 110, high: 60, referred: 150, linked: 110, treated: 82, controlled: 45, remission: 7 },
  { ward: 'Yala Township', subCounty: 'Gem', screened: 540, elevated: 96, high: 52, referred: 130, linked: 95, treated: 70, controlled: 38, remission: 6 },
  { ward: 'Ukwala', subCounty: 'Ugenya', screened: 470, elevated: 88, high: 47, referred: 118, linked: 84, treated: 60, controlled: 31, remission: 4 },
  { ward: 'Usigu', subCounty: 'Bondo', screened: 290, elevated: 52, high: 28, referred: 70, linked: 50, treated: 36, controlled: 18, remission: 3 },
  { ward: 'Sega', subCounty: 'Ugenya', screened: 7, elevated: 1, high: 1, referred: 3, linked: 2, treated: 1, controlled: 0, remission: 0 },
]

export const DEMO_CHPS = 42

export interface WardTile {
  ward: string
  subCounty: string
  /** Suppressed (null) when the ward cohort is below MIN_CELL. */
  screened: number | null
  /** Share at high risk, only when the ward is large enough to publish. */
  highPct: number | null
}

export interface InsightsAggregate {
  screened: number
  chps: number
  wards: number
  elevatedPct: number
  highPct: number
  remission: number
  /** Combined-risk distribution counts (low / elevated / high). */
  bands: { low: number; elevated: number; high: number }
  /** Care cascade funnel (monotonic). */
  cascade: { screened: number; referred: number; linked: number; treated: number; controlled: number }
  /** Controlled among those on treatment (0–1), or null if none treated. */
  bpControlRate: number | null
  /** Per-ward tiles with small-cell suppression applied. */
  wardTiles: WardTile[]
}

const sum = (f: (w: DemoWard) => number) => DEMO_WARDS.reduce((acc, w) => acc + f(w), 0)

/** Compute the de-identified aggregate for the public dashboard from the demo set. */
export function demoAggregate(): InsightsAggregate {
  const screened = sum((w) => w.screened)
  const elevated = sum((w) => w.elevated)
  const high = sum((w) => w.high)
  const treated = sum((w) => w.treated)
  const controlled = sum((w) => w.controlled)

  return {
    screened,
    chps: DEMO_CHPS,
    wards: DEMO_WARDS.length,
    elevatedPct: screened ? elevated / screened : 0,
    highPct: screened ? high / screened : 0,
    remission: sum((w) => w.remission),
    bands: { low: Math.max(0, screened - elevated - high), elevated, high },
    cascade: {
      screened,
      referred: sum((w) => w.referred),
      linked: sum((w) => w.linked),
      treated,
      controlled,
    },
    bpControlRate: treated ? controlled / treated : null,
    wardTiles: DEMO_WARDS.map((w) => ({
      ward: w.ward,
      subCounty: w.subCounty,
      screened: suppress(w.screened),
      highPct: w.screened >= MIN_CELL ? w.high / w.screened : null,
    })),
  }
}
