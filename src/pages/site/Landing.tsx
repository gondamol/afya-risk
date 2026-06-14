import { Link } from 'react-router-dom'
import { SiteShell } from '../../components/SiteShell'
import { useI18n } from '../../i18n/I18nContext'
import { BRAND, EVIDENCE, FUNDER_CTA, HERO, SECTIONS, STATS, STATS_SOURCE } from '../../site/content'

const CONTACT_EMAIL = 'info@gpakgirls.org'

// Accent colour per stat tile so the headline numbers carry weight.
const STAT_TONE = ['text-risk-red', 'text-risk-orange', 'text-brand', 'text-risk-deepred']

/** Public landing page for Linda Afya (site root "/"). Science-forward and
 *  funder-facing; the CHP app lives under /app. */
export function Landing() {
  const { t, lang } = useI18n()
  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-dark p-7 text-white shadow-lg sm:p-10">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-white/5 blur-2xl" />
        <div className="relative max-w-2xl">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
            {t('site_seeking')}
          </span>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">{BRAND.tagline[lang]}</h1>
          <p className="mt-3 text-base font-semibold text-white/90 sm:text-lg">{BRAND.funderLine[lang]}</p>
          <p className="mt-3 text-white/85">{HERO[lang]}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/screen"
              className="min-h-tap inline-flex items-center rounded-xl bg-accent px-5 py-3 font-bold text-white shadow-sm transition hover:bg-accent-dark"
            >
              {t('site_cta_screen')}
            </Link>
            <Link
              to="/science"
              className="min-h-tap inline-flex items-center rounded-xl border border-white/60 px-5 py-3 font-bold text-white transition hover:bg-white/10"
            >
              {t('site_cta_science')}
            </Link>
          </div>
          <Link to="/app" className="mt-4 inline-block text-sm font-semibold text-white/80 underline underline-offset-2">
            {t('site_for_chps')}
          </Link>
        </div>
      </section>

      {/* The problem in numbers */}
      <section className="mt-10">
        <h2 className="mb-3 text-xl font-extrabold text-gray-900">{t('site_stats_title')}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={i} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <p className={`text-3xl font-extrabold sm:text-4xl ${STAT_TONE[i % STAT_TONE.length]}`}>{s.value}</p>
              <p className="mt-1 text-xs leading-snug text-gray-600">{s.label[lang]}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-gray-400">{STATS_SOURCE[lang]}</p>
      </section>

      {/* Narrative sections */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {SECTIONS.map((s) => (
          <section key={s.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-2xl">
                {s.icon}
              </span>
              <h2 className="text-lg font-bold text-gray-900">{s.h[lang]}</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">{s.body[lang]}</p>
            {s.bullets ? (
              <ul className="mt-3 space-y-1.5">
                {s.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2 text-sm text-gray-700">
                    <span className="mt-0.5 text-brand">✓</span>
                    <span>{b[lang]}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {s.id === 'cascade' ? (
              <Link to="/insights" className="mt-3 inline-block text-sm font-semibold text-brand">
                {t('site_nav_insights')} →
              </Link>
            ) : null}
          </section>
        ))}
      </div>

      {/* Evidence teaser */}
      <section className="mt-10">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-xl font-extrabold text-gray-900">📚 {t('site_evidence_title')}</h2>
          <Link to="/science" className="text-sm font-semibold text-brand">
            {t('site_evidence_more')} →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {EVIDENCE.slice(0, 3).map((e, i) => (
            <div key={i} className="rounded-2xl border border-gray-100 border-l-4 border-l-brand bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold leading-snug text-gray-900">{e.claim[lang]}</p>
              <p className="mt-2 text-xs text-gray-500">
                {t('site_source_label')}: {e.source}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Get-involved / funder CTA */}
      <section className="relative mt-10 overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-dark p-8 text-center text-white shadow-lg">
        <div className="pointer-events-none absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-2xl font-extrabold">{t('site_cta_involved')}</h2>
          <p className="mt-3 text-white/90">{FUNDER_CTA[lang]}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="min-h-tap inline-flex items-center rounded-xl bg-accent px-5 py-3 font-bold text-white transition hover:bg-accent-dark"
            >
              {t('site_contact')}
            </a>
            <Link to="/science" className="min-h-tap inline-flex items-center rounded-xl border border-white/60 px-5 py-3 font-bold text-white transition hover:bg-white/10">
              {t('site_cta_science')}
            </Link>
            <Link to="/insights" className="min-h-tap inline-flex items-center rounded-xl border border-white/60 px-5 py-3 font-bold text-white transition hover:bg-white/10">
              {t('site_nav_insights')}
            </Link>
            <Link to="/docs" className="min-h-tap inline-flex items-center rounded-xl border border-white/60 px-5 py-3 font-bold text-white transition hover:bg-white/10">
              {t('site_cta_docs')}
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
