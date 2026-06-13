import { Link, useNavigate, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { Layout } from '../components/Layout'
import { db } from '../db/db'
import { ageFromDob } from '../db/ids'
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

  return (
    <Layout title={member.study_id} onBack={() => navigate('/members')}>
      <div className="card mb-4">
        {pii?.name ? <p className="text-lg font-bold">{pii.name}</p> : null}
        <p className="text-sm text-gray-600">
          {t(member.sex === 'male' ? 'male' : 'female')} · {ageFromDob(member.dob)} {t('q_age').toLowerCase()}
        </p>
        {pii?.phone ? <p className="text-sm text-gray-600">{pii.phone}</p> : null}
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
              <span
                className={`rounded-full px-3 py-1 text-sm font-bold ${LEVEL_PILL[a.combined_risk_level]}`}
              >
                {t(LEVEL_KEY[a.combined_risk_level])}
              </span>
              {a.referral_made ? <span className="text-xs text-risk-orange">↗ {t('record_referral')}</span> : null}
            </div>
          </li>
        ))}
      </ul>

      <Link to={`/assess/${member.id}`} className="btn-primary mt-6 w-full">
        ➕ {t('new_assessment')}
      </Link>
    </Layout>
  )
}
