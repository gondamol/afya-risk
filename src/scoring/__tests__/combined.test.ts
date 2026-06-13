import { describe, expect, it } from 'vitest'
import { combineRisk } from '../combined'
import { triageBp } from '../htn'
import type { CvdResult, FindriscResult } from '../types'

function fr(score: number): FindriscResult {
  return {
    score,
    band: score < 7 ? 'low' : 'slightly_elevated',
    referForGlucoseTest: score >= 7,
  }
}
function cvd(colour: CvdResult['colour']): CvdResult {
  return { colour, riskRange: '', ageBand: 50, sbpBand: 140, ageBelowChart: false }
}

describe('combineRisk — decision rules', () => {
  it('HIGH: FINDRISC ≥ 7 AND CVD ≥ orange', () => {
    expect(combineRisk(fr(8), cvd('orange')).level).toBe('high')
    expect(combineRisk(fr(7), cvd('red')).level).toBe('high')
    expect(combineRisk(fr(12), cvd('deepred')).level).toBe('high')
  })

  it('ELEVATED: FINDRISC ≥ 7 OR CVD ≥ yellow (but not both at high)', () => {
    expect(combineRisk(fr(8), cvd('green')).level).toBe('elevated') // DM only
    expect(combineRisk(fr(3), cvd('yellow')).level).toBe('elevated') // CVD only
    expect(combineRisk(fr(8), cvd('yellow')).level).toBe('elevated') // DM + yellow (not orange)
  })

  it('LOW: FINDRISC < 7 AND CVD green', () => {
    expect(combineRisk(fr(0), cvd('green')).level).toBe('low')
    expect(combineRisk(fr(6), cvd('green')).level).toBe('low')
  })

  it('hypertensive crisis always escalates to HIGH', () => {
    const crisis = triageBp(190, 100)
    expect(crisis.isCrisis).toBe(true)
    expect(combineRisk(fr(0), cvd('green'), crisis).level).toBe('high')
  })

  it('non-crisis HTN does not override the score-based level', () => {
    const stage1 = triageBp(135, 85)
    expect(stage1.isCrisis).toBe(false)
    expect(combineRisk(fr(0), cvd('green'), stage1).level).toBe('low')
  })
})
