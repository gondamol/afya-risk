import { useSync } from '../hooks/useSync'
import { useI18n } from '../i18n/I18nContext'

/** Compact connectivity + outbox indicator shown in the header. */
export function SyncStatus() {
  const { t } = useI18n()
  const { online, pending, syncing, cloudEnabled, triggerSync } = useSync()

  const dot = online ? 'bg-green-300' : 'bg-amber-300'
  const label = pending > 0 ? t('pending_sync', { n: pending }) : t('all_synced')

  return (
    <button
      type="button"
      onClick={() => void triggerSync()}
      disabled={!cloudEnabled || !online || pending === 0 || syncing}
      className="min-h-tap flex items-center gap-2 rounded-full bg-white/15 px-3 text-xs font-medium text-white disabled:opacity-90"
      title={cloudEnabled ? t('sync_now') : 'offline-only build'}
    >
      <span className={`h-2.5 w-2.5 rounded-full ${dot} ${syncing ? 'animate-pulse' : ''}`} />
      <span>{online ? label : t('offline')}</span>
    </button>
  )
}
