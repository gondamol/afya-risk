// Repository — the data-access API the UI uses. Each mutating call writes to
// the local store AND enqueues the cloud-bound row in one Dexie transaction,
// keeping PII out of the sync queue (only de-identified rows are queued).

import { db } from './db'
import { ageFromDob, newId, nowIso } from './ids'
import { dropPending, enqueue } from './sync'
import {
  INSTRUMENT_VERSION,
  type Assessment,
  type CommunityMember,
  type MemberPii,
  type Ward,
} from './types'
import type { RiskFactors } from './riskFactors'
import type { CombinedRiskLevel, CvdColour, Sex } from '../scoring/types'

export interface NewMemberInput {
  study_id: string
  chp_id: string
  dob: string
  sex: Sex
  ward_id: string | null
  name: string
  phone: string | null
  gps_lat?: number | null
  gps_lng?: number | null
  consented: boolean
}

export async function createMember(input: NewMemberInput): Promise<CommunityMember> {
  const id = newId()
  const member: CommunityMember = {
    id,
    study_id: input.study_id,
    chp_id: input.chp_id,
    dob: input.dob,
    sex: input.sex,
    ward_id: input.ward_id,
    gps_lat: input.gps_lat ?? null,
    gps_lng: input.gps_lng ?? null,
    consent_at: input.consented ? nowIso() : null,
    created_at: nowIso(),
  }
  const pii: MemberPii = { member_id: id, name: input.name, phone: input.phone }

  await db.transaction('rw', db.members, db.memberPii, db.syncQueue, async () => {
    await db.members.add(member)
    await db.memberPii.add(pii) // PII stays local; never enqueued
    await enqueue('community_members', id, member)
  })
  return member
}

export interface NewAssessmentInput {
  member_id: string
  chp_id: string
  findrisc_score: number
  cvd_risk_colour: CvdColour
  combined_risk_level: CombinedRiskLevel
  sbp: number | null
  dbp: number | null
  has_dm: boolean
  is_smoker: boolean
  bmi: number
  waist_cm: number
  age_at_assessment: number
  referral_made: boolean
  referral_facility: string | null
  risk_factors?: RiskFactors
}

export async function saveAssessment(input: NewAssessmentInput): Promise<Assessment> {
  const id = newId()
  const assessment: Assessment = {
    id,
    ...input,
    assessment_date: nowIso(),
    instrument_version: INSTRUMENT_VERSION,
    created_at: nowIso(),
  }
  await db.transaction('rw', db.assessments, db.syncQueue, async () => {
    await db.assessments.add(assessment)
    await enqueue('assessments', id, assessment)
  })
  return assessment
}

export function listMembersByChp(chpId: string): Promise<CommunityMember[]> {
  return db.members.where('chp_id').equals(chpId).reverse().sortBy('created_at')
}

export function listAssessmentsByMember(memberId: string): Promise<Assessment[]> {
  return db.assessments.where('member_id').equals(memberId).reverse().sortBy('assessment_date')
}

export function getMemberPii(memberId: string): Promise<MemberPii | undefined> {
  return db.memberPii.get(memberId)
}

export interface MemberPatch {
  study_id?: string
  dob?: string
  sex?: Sex
  ward_id?: string | null
  name?: string
  phone?: string | null
}

/** Edit a member's details (e.g. fix a duplicate study id). Re-queues an
 *  upsert so the correction propagates to the cloud. PII stays local. */
export async function updateMember(id: string, patch: MemberPatch): Promise<void> {
  await db.transaction('rw', db.members, db.memberPii, db.syncQueue, async () => {
    const m = await db.members.get(id)
    if (!m) return
    const updated: CommunityMember = {
      ...m,
      study_id: patch.study_id ?? m.study_id,
      dob: patch.dob ?? m.dob,
      sex: patch.sex ?? m.sex,
      ward_id: patch.ward_id !== undefined ? patch.ward_id : m.ward_id,
    }
    await db.members.put(updated)
    const pii = await db.memberPii.get(id)
    await db.memberPii.put({
      member_id: id,
      name: patch.name ?? pii?.name ?? '',
      phone: patch.phone !== undefined ? patch.phone : (pii?.phone ?? null),
    })
    await enqueue('community_members', id, updated)
  })
}

/** Delete a single assessment locally and queue a cloud delete. */
export async function deleteAssessment(id: string): Promise<void> {
  await db.transaction('rw', db.assessments, db.syncQueue, async () => {
    await db.assessments.delete(id)
    await dropPending(id)
    await enqueue('assessments', id, { id }, 'delete')
  })
}

/** Delete a member and all their assessments locally, and queue cloud deletes.
 *  PII is removed locally (it was never synced). */
export async function deleteMember(id: string): Promise<void> {
  await db.transaction('rw', db.members, db.memberPii, db.assessments, db.syncQueue, async () => {
    const assessments = await db.assessments.where('member_id').equals(id).toArray()
    for (const a of assessments) {
      await db.assessments.delete(a.id)
      await dropPending(a.id)
      await enqueue('assessments', a.id, { id: a.id }, 'delete')
    }
    await db.memberPii.delete(id)
    await db.members.delete(id)
    await dropPending(id)
    await enqueue('community_members', id, { id }, 'delete')
  })
}

export async function seedWards(wards: Ward[]): Promise<void> {
  await db.wards.bulkPut(wards)
}

export function listWards(): Promise<Ward[]> {
  return db.wards.toArray()
}

/** Convenience re-export so callers can derive age consistently. */
export { ageFromDob }
