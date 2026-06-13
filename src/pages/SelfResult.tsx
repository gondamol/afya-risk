import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { Layout } from '../components/Layout'
import { RiskLenses } from '../components/RiskLenses'
import { guidanceEngine } from '../ai/guidance'
import { ageFromDob } from '../db/ids'
import { followupStatus } from '../db/longitudinal'
import { getSelfScreen } from '../db/selfScreen'
import { notificationPermission, requestNotifications, showNotification } from '../lib/notify'
import { scoreCvd } from '../scoring/cvd'
import { bmiFromMeasurements, scoreFindrisc } from '../scoring/findrisc'
import { triageBp } from '../scoring/htn'
import { combineRisk } from '../scoring/combined'
import type { RiskBand } from '../scoring/perCondition'
import { useI18n } from '../i18n/I18nContext'
import type { StringKey } from '../i18n/strings'

const HEADLINE: Record<RiskBand, { key: StringKey; cls: string }> = {
  low: { key: 'self_head_low', cls: 'bg-risk-green text-white' },
  borderline: { key: 'self_head_borderline', cls: 'bg-risk-yellow text-gray-900' },
  raised: { key: 'self_head_raised', cls: 'bg-risk-orange text-white' },
  high: { key: 'self_head_high', cls: 'bg-risk-red text-white' },
  very_high: { key: 'self_head_very_high', cls: 'bg-risk-deepred text-white' },
}

export function SelfResult() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const { id = '' } = useParams()
  const [reminderOn, setReminderOn] = useState(notificationPermission() === 'granted')

  const rec = useLiveQuery(() => getSelfScreen(id), [id])

  if (rec === undefined) return <Layout title={t('loading')}>{t('loading')}</Layout>
  if (rec === null || !rec) {
    return (
      <Layout title={t('self_result_title')} onBack={() => navigate('/screen')}>
        —
      </Layout>
    )
  }

  const age = ageFromDob(rec.dob)
  const bmi = bmiFromMeasurements(rec.weight, rec.height)
  const findrisc = scoreFindrisc({
    ageYears: age,
    bmi,
    waistCm: rec.waist ?? 0,
    sex: rec.sex,
    onAntihypertensives: rec.on_antihypertensives,
    historyHighGlucose: rec.history_high_glucose,
  })
  const cvd = scoreCvd({
    hasDiabetes: rec.has_diabetes,
    sex: rec.sex,
    isSmoker: rec.is_smoker,
    ageYears: age,
    sbp: rec.sbp ?? 120,
  })
  const htn = rec.sbp != null && rec.dbp != null ? triageBp(rec.sbp, rec.dbp) : undefined
  const combined = combineRisk(findrisc, cvd, htn)

  const guidance = guidanceEngine
    .advise({
      sex: rec.sex,
      ageYears: age,
      bmi,
      waistCm: rec.waist ?? 0,
      isSmoker: rec.is_smoker,
      hasDiabetes: rec.has_diabetes,
      onAntihypertensives: rec.on_antihypertensives,
      findriscRefer: findrisc.referForGlucoseTest,
      cvdColour: cvd.colour,
      htnCategory: htn?.category,
      isCrisis: htn?.isCrisis ?? false,
      combinedLevel: combined.level,
      riskFactors: {},
    })
    .slice(0, 5)

  const head = HEADLINE[rec.worst_band]
  const dueDate = rec.next_screen_at.slice(0, 10)
  const overdue = followupStatus(rec.next_screen_at) === 'overdue'

  async function enableReminder() {
    const perm = await requestNotifications()
    if (perm === 'granted') {
      setReminderOn(true)
      showNotification(t('self_reminder_set_title'), t('self_reminder_set_body', { date: dueDate }))
    }
  }

  return (
    <Layout title={t('self_result_title')} onBack={() => navigate('/screen')}>
      <div className={`rounded-2xl p-5 text-center shadow ${head.cls}`}>
        <div className="text-xl font-extrabold">{t(head.key)}</div>
        <div className="mt-1 text-sm opacity-90">
          {t('self_result_for', { age: String(age) })}
        </div>
      </div>

      <RiskLenses findrisc={findrisc} cvd={cvd} htn={htn} />

      <section className="mt-5">
        <h3 className="font-bold">✅ {t('self_actions_title')}</h3>
        <p className="mb-2 text-sm text-gray-500">{t('self_actions_subtitle')}</p>
        <ul className="space-y-2">
          {guidance.map((g) => (
            <li key={g.id} className="rounded-xl border-l-4 border-brand bg-white p-3 shadow-sm">
              <p className="font-semibold">{t(g.titleKey)}</p>
              <p className="text-sm text-gray-700">{t(g.messageKey)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="card mt-5">
        <h3 className="font-bold">🔔 {t('self_recheck_title')}</h3>
        <p className="mt-1 text-sm text-gray-700">
          {overdue ? t('self_recheck_overdue') : t('self_recheck_on', { date: dueDate })}
        </p>
        {reminderOn ? (
          <p className="mt-2 text-sm font-semibold text-brand">✓ {t('self_reminder_on')}</p>
        ) : (
          <button className="btn-secondary mt-3 w-full" onClick={() => void enableReminder()}>
            {t('self_reminder_enable')}
          </button>
        )}
      </section>

      <p className="mt-4 text-center text-xs text-gray-400">{t('self_disclaimer')}</p>

      <button className="btn-primary mt-4 w-full" onClick={() => navigate('/screen/new')}>
        {t('self_screen_again')}
      </button>
      <button className="btn-secondary mt-3 w-full" onClick={() => navigate('/screen')}>
        {t('self_view_history')}
      </button>
    </Layout>
  )
}
