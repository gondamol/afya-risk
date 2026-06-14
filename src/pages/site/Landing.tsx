import { Link } from 'react-router-dom'
import { SiteShell } from '../../components/SiteShell'
import { useI18n } from '../../i18n/I18nContext'
import { BRAND, EVIDENCE, FUNDER_CTA, HERO, SECTIONS, STATS, STATS_SOURCE } from '../../site/content'

const CONTACT_EMAIL = 'info@gpakgirls.org'

/** Public landing page for Linda Afya (the site root "/"). Science-forward and
 *  funder-facing; the CHP app lives under /app. */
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
        <p className="mt-2 text-sm font-semibold text-white/80">{BRAND.funderLine[lang]}</p>
        <p className="mt-3 text-white/90">{HERO[lang]}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/screen" className="btn-primary bg-white !text-brand">
            {t('site_cta_screen')}
          </Link>
          <Link to="/science" className="btn-secondary border-white !text-white">
            {t('site_cta_science')}
          </Link>
        </div>
        <Link to="/app" className="mt-4 inline-block text-sm font-semibold text-white/80 underline">
          {t('site_for_chps')}
        </Link>
      </section>

      {/* The problem in numbers */}
      <section className="mt-6">
        <h2 className="mb-2 font-bold text-brand">{t('site_stats_title')}</h2>
        <div className="grid grid-cols-2 gap-3">
          {STATS.map((s, i) => (
            <div key={i} className="card">
              <p className="text-3xl font-extrabold text-brand">{s.value}</p>
              <p className="mt-1 text-xs text-gray-600">{s.label[lang]}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-gray-400">{STATS_SOURCE[lang]}</p>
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

      {/* Evidence teaser */}
      <section className="mt-6">
        <h2 className="mb-2 font-bold text-brand">📚 {t('site_evidence_title')}</h2>
        <ul className="space-y-2">
          {EVIDENCE.slice(0, 3).map((e, i) => (
            <li key={i} className="card">
              <p className="text-sm font-semibold text-gray-900">{e.claim[lang]}</p>
              <p className="mt-1 text-xs text-gray-500">
                {t('site_source_label')}: {e.source}
              </p>
            </li>
          ))}
        </ul>
        <Link to="/science" className="mt-3 inline-block font-semibold text-brand">
          {t('site_evidence_more')} →
        </Link>
      </section>

      {/* Get-involved / funder CTA */}
      <section className="mt-6 rounded-2xl bg-brand/5 p-6">
        <h2 className="text-center text-lg font-bold text-brand">{t('site_cta_involved')}</h2>
        <p className="mt-2 text-center text-sm text-gray-700">{FUNDER_CTA[lang]}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn-primary">
            {t('site_contact')}
          </a>
          <Link to="/science" className="btn-secondary">
            {t('site_cta_science')}
          </Link>
          <Link to="/insights" className="btn-secondary">
            {t('site_nav_insights')}
          </Link>
          <Link to="/docs" className="btn-secondary">
            {t('site_cta_docs')}
          </Link>
        </div>
      </section>
    </SiteShell>
  )
}
