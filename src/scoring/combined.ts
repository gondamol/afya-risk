// Combined referral logic — fuses the FINDRISC (T2DM) and WHO/ISH CVD
// results into one traffic-light decision for the CHP.
//
// Decision rules (from the project specification):
//   FINDRISC ≥ 7 AND CVD ≥ ORANGE (≥20%)  → COMBINED HIGH  (refer same day)
//   FINDRISC ≥ 7 OR  CVD ≥ YELLOW (≥10%)   → ELEVATED       (refer this week)
//   FINDRISC < 7 AND CVD = GREEN (<10%)     → LOW            (reassess in 12m)
//
// A hypertensive crisis (if a BP device was used) always escalates to HIGH —
// it is a same-day emergency irrespective of the longer-term risk scores.

import { CVD_RANK } from './cvd'
import type { CombinedRiskLevel, CvdResult, FindriscResult } from './types'
import type { HtnResult } from './htn'

export interface CombinedResult {
  level: CombinedRiskLevel
}

export function combineRisk(
  findrisc: FindriscResult,
  cvd: CvdResult,
  htn?: HtnResult,
): CombinedResult {
  if (htn?.isCrisis) return { level: 'high' }

  const dmElevated = findrisc.referForGlucoseTest // score ≥ 7
  const cvdAtLeastOrange = CVD_RANK[cvd.colour] >= CVD_RANK.orange
  const cvdAtLeastYellow = CVD_RANK[cvd.colour] >= CVD_RANK.yellow

  if (dmElevated && cvdAtLeastOrange) return { level: 'high' }
  if (dmElevated || cvdAtLeastYellow) return { level: 'elevated' }
  return { level: 'low' }
}
