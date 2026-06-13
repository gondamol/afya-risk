import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { useAuth } from '../auth/AuthContext'
import { Layout } from '../components/Layout'
import { db } from '../db/db'
import type { CombinedRiskLevel } from '../scoring/types'
import { useI18n } from '../i18n/I18nContext'

const LEVEL_DOT: Record<CombinedRiskLevel, string> = {
  low: 'bg-risk-green',
  elevated: 'bg-risk-orange',
  high: 'bg-risk-red',
}

export function MemberList() {
  const { t } = useI18n()
  const { user } = useAuth()
  const [q, setQ] = useState('')

  // Members for this CHP, each annotated with their latest combined-risk level.
  const rows = useLiveQuery(async () => {
    if (!user) return []
    const members = await db.members.where('chp_id').equals(user.id).reverse().sortBy('created_at')
    return Promise.all(
      members.map(async (m) => {
        const latest = await db.assessments
          .where('member_id')
          .equals(m.id)
          .reverse()
          .sortBy('assessment_date')
        return { member: m, level: latest[0]?.combined_risk_level, count: latest.length }
      }),
    )
  }, [user?.id])

  const filtered = (rows ?? []).filter((r) =>
    r.member.study_id.toLowerCase().includes(q.toLowerCase()),
  )

  return (
    <Layout title={t('my_members')} tabs>
      <input
        className="field mb-4"
        placeholder={t('study_id')}
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p className="mt-8 text-center text-gray-500">{t('no_members')}</p>
      ) : (
        <ul className="space-y-2">
          {filtered.map(({ member, level, count }) => (
            <li key={member.id}>
              <Link to={`/member/${member.id}`} className="card flex items-center gap-3">
                {level ? (
                  <span className={`h-3 w-3 flex-shrink-0 rounded-full ${LEVEL_DOT[level]}`} />
                ) : (
                  <span className="h-3 w-3 flex-shrink-0 rounded-full bg-gray-300" />
                )}
                <span className="flex-1 font-semibold">{member.study_id}</span>
                <span className="text-sm text-gray-500">{count}×</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Link to="/assess" className="btn-primary mt-6 w-full">
        ➕ {t('new_assessment')}
      </Link>
    </Layout>
  )
}
