// First-run seed data. Wards are seeded locally so member registration works
// fully offline. These are real Siaya County wards (the initial deployment
// site); extend or replace via the supervisor/admin tooling.

import { db } from './db'
import { newId } from './ids'
import type { Ward } from './types'

const SIAYA_WARDS: Omit<Ward, 'id'>[] = [
  { name: 'Siaya Township', sub_county: 'Alego Usonga', county: 'Siaya' },
  { name: 'North Gem', sub_county: 'Gem', county: 'Siaya' },
  { name: 'West Gem', sub_county: 'Gem', county: 'Siaya' },
  { name: 'Central Sakwa', sub_county: 'Bondo', county: 'Siaya' },
  { name: 'North Sakwa', sub_county: 'Bondo', county: 'Siaya' },
  { name: 'Usonga', sub_county: 'Alego Usonga', county: 'Siaya' },
  { name: 'Ugunja', sub_county: 'Ugunja', county: 'Siaya' },
  { name: 'Ukwala', sub_county: 'Ugenya', county: 'Siaya' },
  { name: 'West Ugenya', sub_county: 'Ugenya', county: 'Siaya' },
  { name: 'South Uyoma', sub_county: 'Rarieda', county: 'Siaya' },
]

export async function seedIfEmpty(): Promise<void> {
  const count = await db.wards.count()
  if (count > 0) return
  await db.wards.bulkAdd(SIAYA_WARDS.map((w) => ({ id: newId(), ...w })))
}
