import { Link, useNavigate, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { useAuth } from '../auth/AuthContext'
import { Layout } from '../components/Layout'
import { db } from '../db/db'
import { ageFromDob } from '../db/ids'
import { deleteAssessment, deleteMember } from '../db/repo'
import { flushSyncQueue } from '../db/sync'
import type { CombinedRiskLevel } from '../scoring/types'
import { useI18n } from '../i18n/I18nContext'

const LEVEL_KEY: Record<CombinedRiskLevel, 'combined_low' | 'combined_elevated' | 'combined_high'> = {
  low: 'combined_low',
  elevated: 'combined_elevated',
  high: 'combined_high',
}
const LEVEL_PILL: Record<CombinedRiskLevel, string> = {
  low: 'bg-risk-green text-white',
  elevated: 'bg-risk-orange text-white',
  high: 'bg-risk-red text-white',
}

export function MemberDetail() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { memberId = '' } = useParams()

  const data = useLiveQuery(async () => {
    const member = await db.members.get(memberId)
    if (!member) return null
    const pii = await db.memberPii.get(memberId)
    const assessments = await db.assessments
      .where('member_id')
      .equals(memberId)
      .reverse()
      .sortBy('assessment_date')
    return { member, pii, assessments }
  }, [memberId])

  if (data === undefined) return <Layout title={t('loading')}>{t('loading')}</Layout>
  if (data === null) return <Layout title={t('my_members')} onBack={() => navigate('/members')}>—</Layout>

  const { member, pii, assessments } = data
  // Owner CHP can edit & delete their own; supervisors/admins can delete any.
  const isOwner = user?.id === member.chp_id
  const canEdit = isOwner
  const canDelete = isOwner || user?.role === 'supervisor' || user?.role === 'admin'

  async function onDeleteMember() {
    if (!confirm(t('confirm_delete_member'))) return
    await deleteMember(member.id)
    void flushSyncQueue()
    navigate('/members')
  }

  async function onDeleteAssessment(id: string) {
    if (!confirm(t('confirm_delete_assessment'))) return
    await deleteAssessment(id)
    void flushSyncQueue()
  }

  return (
    <Layout title={member.study_id} onBack={() => navigate('/members')}>
      <div className="card mb-4">
        <div className="flex items-start">
          <div className="flex-1">
            {pii?.name ? <p className="text-lg font-bold">{pii.name}</p> : null}
            <p className="text-sm text-gray-600">
              {member.study_id} · {t(member.sex === 'male' ? 'male' : 'female')} ·{' '}
              {ageFromDob(member.dob)} {t('q_age').toLowerCase()}
            </p>
            {pii?.phone ? <p className="text-sm text-gray-600">{pii.phone}</p> : null}
            {pii?.national_id ? (
              <p className="text-sm text-gray-600">{t('national_id')}: {pii.national_id}</p>
            ) : null}
          </div>
          {canEdit ? (
            <Link to={`/member/${member.id}/edit`} className="min-h-tap font-semibold text-brand">
              ✏️ {t('edit')}
            </Link>
          ) : null}
        </div>
      </div>

      <h3 className="mb-2 font-bold">{t('result_title')}</h3>
      <ul className="space-y-2">
        {assessments.map((a) => (
          <li key={a.id} className="card flex items-center gap-3">
            <div className="flex-1">
              <p className="text-sm text-gray-500">{a.assessment_date.slice(0, 10)}</p>
              <p className="font-semibold">
                {t('diabetes_risk')}: {a.findrisc_score}/18
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={`rounded-full px-3 py-1 text-sm font-bold ${LEVEL_PILL[a.combined_risk_level]}`}>
                {t(LEVEL_KEY[a.combined_risk_level])}
              </span>
              {a.referral_made ? <span className="text-xs text-risk-orange">↗ {t('record_referral')}</span> : null}
            </div>
            {canDelete ? (
              <button
                onClick={() => void onDeleteAssessment(a.id)}
                aria-label={t('delete_assessment')}
                className="min-h-tap min-w-tap text-risk-red"
              >
                🗑
              </button>
            ) : null}
          </li>
        ))}
      </ul>

      <Link to={`/assess/${member.id}`} className="btn-primary mt-6 w-full">
        ➕ {t('new_assessment')}
      </Link>

      {canDelete ? (
        <button
          onClick={() => void onDeleteMember()}
          className="btn-secondary mt-3 w-full border-risk-red text-risk-red"
        >
          🗑 {t('delete_member')}
        </button>
      ) : null}
    </Layout>
  )
}
