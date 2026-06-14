import { Link } from 'react-router-dom'
import { SiteShell } from '../../components/SiteShell'
import { useI18n } from '../../i18n/I18nContext'
import { BRAND, HERO, SECTIONS } from '../../site/content'

/** Public landing page for Linda Afya (/about). Science-forward, funder-facing. */
export function Landing() {
  const { t, lang } = useI18n()
  return (
    <SiteShell>
      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-br from-brand to-brand-dark p-6 text-white shadow">
        <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
          {t('site_seeking')}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight">{BRAND.tagline[lang]}</h1>
        <p className="mt-3 text-white/90">{HERO[lang]}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/screen" className="btn-primary bg-white !text-brand">
            {t('site_cta_screen')}
          </Link>
          <Link to="/science" className="btn-secondary border-white !text-white">
            {t('site_cta_science')}
          </Link>
        </div>
      </section>

      {/* Narrative sections */}
      <div className="mt-6 space-y-4">
        {SECTIONS.map((s) => (
          <section key={s.id} className="card">
            <h2 className="flex items-center gap-2 text-lg font-bold text-brand">
              <span className="text-2xl">{s.icon}</span>
              {s.h[lang]}
            </h2>
            <p className="mt-2 text-gray-700">{s.body[lang]}</p>
            {s.bullets ? (
              <ul className="mt-3 space-y-1">
                {s.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2 text-sm text-gray-700">
                    <span className="text-brand">✓</span>
                    <span>{b[lang]}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {s.id === 'cascade' ? (
              <Link to="/insights" className="mt-3 inline-block font-semibold text-brand">
                {t('site_nav_insights')} →
              </Link>
            ) : null}
          </section>
        ))}
      </div>

      {/* Get-involved CTA */}
      <section className="mt-6 rounded-2xl bg-brand/5 p-6 text-center">
        <p className="text-lg font-bold text-brand">{t('site_cta_involved')}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Link to="/science" className="btn-secondary">
            {t('site_cta_science')}
          </Link>
          <Link to="/insights" className="btn-secondary">
            {t('site_nav_insights')}
          </Link>
          <Link to="/" className="btn-primary">
            {t('site_nav_app')}
          </Link>
        </div>
      </section>
    </SiteShell>
  )
}
