// Sync service — the outbox/queue that makes the app offline-first.
//
// Every cloud-bound write is recorded in `syncQueue` inside the same local
// transaction as the data write, so a record is never lost if the network is
// down or the app is killed. flushSyncQueue() pushes pending rows to Supabase
// (upsert) and marks them synced. It is a no-op when Supabase is unconfigured
// or the device is offline.

import { db } from './db'
import { newId, nowIso } from './ids'
import { isSupabaseConfigured, supabase } from './supabase'
import type { SyncQueueRow } from './types'

export type SyncTable = SyncQueueRow['table_name']

/** Queue a row for cloud sync. Call inside the same tx as the data write. */
export async function enqueue(table: SyncTable, rowId: string, row: unknown): Promise<void> {
  await db.syncQueue.add({
    id: newId(),
    table_name: table,
    row_id: rowId,
    payload: JSON.stringify(row),
    created_at: nowIso(),
    synced_at: null,
  })
}

export async function pendingCount(): Promise<number> {
  return db.syncQueue.filter((r) => r.synced_at === null).count()
}

export function isOnline(): boolean {
  return typeof navigator === 'undefined' ? true : navigator.onLine
}

export interface FlushResult {
  pushed: number
  remaining: number
  skipped: boolean
  error?: string
}

/** Push all pending queue rows to Supabase. Safe to call repeatedly. */
export async function flushSyncQueue(): Promise<FlushResult> {
  if (!isSupabaseConfigured || !supabase || !isOnline()) {
    return { pushed: 0, remaining: await pendingCount(), skipped: true }
  }

  const pending = await db.syncQueue.filter((r) => r.synced_at === null).toArray()
  let pushed = 0

  for (const item of pending) {
    try {
      const payload = JSON.parse(item.payload)
      const { error } = await supabase.from(item.table_name).upsert(payload)
      if (error) {
        return {
          pushed,
          remaining: pending.length - pushed,
          skipped: false,
          error: error.message,
        }
      }
      await db.syncQueue.update(item.id, { synced_at: nowIso() })
      pushed++
    } catch (e) {
      return {
        pushed,
        remaining: pending.length - pushed,
        skipped: false,
        error: e instanceof Error ? e.message : String(e),
      }
    }
  }

  return { pushed, remaining: await pendingCount(), skipped: false }
}

/** Register listeners so the queue drains automatically when connectivity returns. */
export function startAutoSync(onChange?: (r: FlushResult) => void): () => void {
  const run = () => {
    void flushSyncQueue().then((r) => onChange?.(r))
  }
  window.addEventListener('online', run)
  // Attempt an initial flush (e.g. app opened while already online).
  run()
  return () => window.removeEventListener('online', run)
}
