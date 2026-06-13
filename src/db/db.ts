// Offline-first local store (IndexedDB via Dexie). This is the source of
// truth on the device: every assessment is completed and persisted here with
// zero connectivity, then mirrored to Supabase by the sync service.

import Dexie, { type Table } from 'dexie'
import type {
  Assessment,
  CommunityMember,
  MemberPii,
  SyncQueueRow,
  User,
  Ward,
} from './types'

export class AfyaDB extends Dexie {
  users!: Table<User, string>
  members!: Table<CommunityMember, string>
  memberPii!: Table<MemberPii, string>
  assessments!: Table<Assessment, string>
  wards!: Table<Ward, string>
  syncQueue!: Table<SyncQueueRow, string>

  constructor() {
    super('afya-risk')
    this.version(1).stores({
      // Only indexed columns are listed; other fields are stored but not indexed.
      users: 'id, phone, role, ward_id',
      members: 'id, study_id, chp_id, ward_id, created_at',
      memberPii: 'member_id', // PII isolated in its own table
      assessments: 'id, member_id, chp_id, assessment_date, combined_risk_level',
      wards: 'id, sub_county, county',
      syncQueue: 'id, synced_at, created_at',
    })
  }
}

export const db = new AfyaDB()
