import { describe, expect, it } from 'vitest'
import { demoAggregate, suppress, MIN_CELL, DEMO_WARDS } from '../demoData'

describe('suppress (small-cell)', () => {
  it('hides counts below MIN_CELL and keeps the rest', () => {
    expect(suppress(MIN_CELL - 1)).toBeNull()
    expect(suppress(0)).toBeNull()
    expect(suppress(MIN_CELL)).toBe(MIN_CELL)
    expect(suppress(820)).toBe(820)
  })
})

describe('demoAggregate', () => {
  const a = demoAggregate()

  it('sums screened across wards', () => {
    expect(a.screened).toBe(DEMO_WARDS.reduce((s, w) => s + w.screened, 0))
  })

  it('produces a monotonic care-cascade funnel', () => {
    expect(a.cascade.screened).toBeGreaterThanOrEqual(a.cascade.referred)
    expect(a.cascade.referred).toBeGreaterThanOrEqual(a.cascade.linked)
    expect(a.cascade.linked).toBeGreaterThanOrEqual(a.cascade.treated)
    expect(a.cascade.treated).toBeGreaterThanOrEqual(a.cascade.controlled)
  })

  it('reports a BP control rate between 0 and 1', () => {
    expect(a.bpControlRate).not.toBeNull()
    expect(a.bpControlRate!).toBeGreaterThan(0)
    expect(a.bpControlRate!).toBeLessThanOrEqual(1)
  })

  it('suppresses the tiny ward tile but still counts it in the totals', () => {
    const sega = a.wardTiles.find((w) => w.ward === 'Sega')!
    expect(sega.screened).toBeNull() // 7 < 10 → hidden
    expect(sega.highPct).toBeNull()
    // ...but the aggregate still includes those 7.
    const tilesShown = a.wardTiles.filter((w) => w.screened != null).length
    expect(tilesShown).toBe(DEMO_WARDS.length - 1)
  })

  it('risk bands sum to the screened total', () => {
    expect(a.bands.low + a.bands.elevated + a.bands.high).toBe(a.screened)
  })
})
