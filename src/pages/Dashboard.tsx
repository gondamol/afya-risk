import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { Layout } from '../components/Layout'
import { useI18n } from '../i18n/I18nContext'

// Minimal home screen; the full CHP dashboard (member list, stats) is built
// in the dashboards milestone.
export function Dashboard() {
  const { t } = useI18n()
  const { user } = useAuth()

  return (
    <Layout title={t('dashboard')}>
      <p className="mb-4 text-lg font-semibold">{t('welcome', { name: user?.name ?? '' })}</p>

      <Link to="/assess" className="btn-primary mb-3 w-full">
        ➕ {t('new_assessment')}
      </Link>
      <Link to="/members" className="btn-secondary mb-3 w-full">
        👥 {t('my_members')}
      </Link>
      {user && user.role !== 'chp' ? (
        <Link to="/supervisor" className="btn-secondary w-full">
          📊 {t('supervisor_view')}
        </Link>
      ) : null}
    </Layout>
  )
}
