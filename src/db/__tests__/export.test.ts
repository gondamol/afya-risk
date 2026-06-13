import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { buildAssessmentsCsv } from '../export'
import { db } from '../db'
import { createMember, saveAssessment } from '../repo'

beforeEach(async () => {
  await db.delete()
  await db.open()
})

describe('buildAssessmentsCsv — de-identification', () => {
  it('includes the study_id but never the member name or phone', async () => {
    const m = await createMember({
      study_id: 'STUDY-042',
      chp_id: 'chp1',
      dob: '1970-01-01',
      sex: 'female',
      ward_id: null,
      name: 'Asha Otieno', // PII — must NOT appear
      phone: '0712345678', // PII — must NOT appear
      consented: true,
    })
    await saveAssessment({
      member_id: m.id,
      chp_id: 'chp1',
      findrisc_score: 9,
      cvd_risk_colour: 'yellow',
      combined_risk_level: 'elevated',
      sbp: 145,
      dbp: 88,
      has_dm: false,
      is_smoker: false,
      bmi: 28.3,
      waist_cm: 90,
      age_at_assessment: 56,
      referral_made: true,
      referral_facility: 'Siaya County Referral',
      risk_factors: { alcohol: 'weekly', insurance: 'none', residenceType: 'urban' },
    })

    const csv = await buildAssessmentsCsv()
    const [header, row] = csv.trim().split('\n')
    expect(header).toContain('study_id')
    expect(header).toContain('alcohol')
    expect(header).toContain('insurance')
    expect(header).toContain('migrated_rural_to_urban')
    expect(row).toContain('STUDY-042')
    expect(row).toContain('elevated')
    expect(row).toContain('weekly') // captured risk factor
    expect(csv).not.toContain('Asha Otieno')
    expect(csv).not.toContain('0712345678')
    // One header + one data row.
    expect(csv.trim().split('\n')).toHaveLength(2)
  })
})
