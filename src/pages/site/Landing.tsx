import { Link } from 'react-router-dom'
import { SiteShell } from '../../components/SiteShell'
import { HeroArt } from '../../components/Logo'
import { SiteIcon } from '../../components/SiteIcons'
import { useI18n } from '../../i18n/I18nContext'
import {
  ALIGNMENT,
  BRAND,
  CATEGORY,
  EVIDENCE,
  FUNDER_CTA,
  HERO,
  RESEARCH_PROGRAM,
  SECTIONS,
  STATS,
  STATS_SOURCE,
  TRACK_RECORD,
} from '../../site/content'

const CONTACT_EMAIL = 'info@gpakgirls.org'
const mailto = (subject: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`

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
        <HeroArt className="pointer-events-none absolute inset-0 h-full w-full opacity-60" />
        <div className="relative max-w-2xl">
          <span className="animate-in inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
            {CATEGORY[lang]}
          </span>
          <h1
            className="animate-in mt-4 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl"
            style={{ animationDelay: '60ms' }}
          >
            {BRAND.tagline[lang]}
          </h1>
          <p
            className="animate-in mt-3 text-base font-semibold text-white/90 sm:text-lg"
            style={{ animationDelay: '120ms' }}
          >
            {BRAND.funderLine[lang]}
          </p>
          <p className="animate-in mt-3 text-white/85" style={{ animationDelay: '180ms' }}>
            {HERO[lang]}
          </p>
          <div className="animate-in mt-6 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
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
      <section className="mt-12">
        <h2 className="mb-4 text-balance text-xl font-extrabold tracking-tight text-gray-900">
          {t('site_stats_title')}
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={i}
              className="animate-in rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <p className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${STAT_TONE[i % STAT_TONE.length]}`}>
                {s.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-gray-600">{s.label[lang]}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-gray-500">{STATS_SOURCE[lang]}</p>
      </section>

      {/* Narrative sections */}
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {SECTIONS.map((s) => (
          <section
            key={s.id}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <SiteIcon name={s.id} className="h-6 w-6" />
              </span>
              <h2 className="text-balance text-lg font-bold tracking-tight text-gray-900">{s.h[lang]}</h2>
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

      {/* Track record — proof of execution (the Seme/Kisumu work) */}
      <section className="mt-12 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="flex items-center gap-2.5 text-balance text-xl font-extrabold tracking-tight text-gray-900">
          <SiteIcon name="team" className="h-6 w-6 flex-shrink-0 text-brand" />
          {t('site_track_title')}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">{TRACK_RECORD.intro[lang]}</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {TRACK_RECORD.points.map((p, i) => (
            <li key={i} className="flex gap-2 rounded-2xl bg-gray-50/60 p-4 text-sm leading-snug text-gray-700">
              <span className="mt-0.5 flex-shrink-0 text-brand">✓</span>
              <span>{p[lang]}</span>
            </li>
          ))}
        </ul>
        <Link to="/team" className="mt-4 inline-block text-sm font-semibold text-brand">
          {t('site_track_link')} →
        </Link>
      </section>

      {/* Research program */}
      <section className="mt-12 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="flex items-center gap-2.5 text-balance text-xl font-extrabold tracking-tight text-gray-900">
          <SiteIcon name="research" className="h-6 w-6 flex-shrink-0 text-brand" />
          {t('site_research_title')}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">{RESEARCH_PROGRAM.intro[lang]}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RESEARCH_PROGRAM.items.map((it, i) => (
            <div
              key={i}
              className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4 transition-colors hover:bg-gray-50"
            >
              <p className="font-bold text-brand">{it.h[lang]}</p>
              <p className="mt-1 text-sm leading-snug text-gray-600">{it.p[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Theory of Change teaser */}
      <section className="mt-12 flex flex-col gap-4 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="max-w-2xl">
          <h2 className="flex items-center gap-2.5 text-balance text-xl font-extrabold tracking-tight text-gray-900">
            <SiteIcon name="approach" className="h-6 w-6 flex-shrink-0 text-brand" />
            {t('approach_title')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">{t('site_toc_teaser')}</p>
        </div>
        <Link
          to="/approach"
          className="min-h-tap inline-flex flex-shrink-0 items-center self-start rounded-xl border border-brand px-5 py-3 font-bold text-brand transition hover:bg-brand/5 sm:self-auto"
        >
          {t('site_toc_link')} →
        </Link>
      </section>

      {/* Evidence teaser */}
      <section className="mt-12">
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <h2 className="flex items-center gap-2.5 text-balance text-xl font-extrabold tracking-tight text-gray-900">
            <SiteIcon name="evidence" className="h-6 w-6 flex-shrink-0 text-brand" />
            {t('site_evidence_title')}
          </h2>
          <Link
            to="/science"
            className="flex-shrink-0 text-sm font-semibold text-brand underline-offset-2 hover:underline"
          >
            {t('site_evidence_more')} →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {EVIDENCE.slice(0, 3).map((e, i) => (
            <div
              key={i}
              className="flex flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <p className="text-pretty text-sm font-semibold leading-snug text-gray-900">{e.claim[lang]}</p>
              <p className="mt-auto pt-3 text-xs leading-snug text-gray-500">
                <span className="font-semibold uppercase tracking-wide text-brand">{t('site_source_label')}</span>
                <br />
                {e.source}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Funder & policy alignment */}
      <section className="mt-12">
        <h2 className="text-balance text-xl font-extrabold tracking-tight text-gray-900">{t('site_alignment_title')}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">{ALIGNMENT.intro[lang]}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ALIGNMENT.items.map((it, i) => (
            <div key={i} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <p className="font-bold text-gray-900">{it.h[lang]}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{it.p[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Get-involved / funder CTA */}
      <section className="relative mt-12 overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-dark p-8 text-center text-white shadow-lg ring-1 ring-accent/25 sm:p-12">
        <div className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-accent/25 blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">{t('site_cta_involved')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/90">{FUNDER_CTA[lang]}</p>
          {/* Primary action stands alone; partner/connect are clearly secondary. */}
          <div className="mt-7 flex justify-center">
            <a
              href={mailto('Funding — Linda Afya')}
              className="min-h-tap inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-lg font-bold text-white shadow-[0_10px_34px_-6px_rgba(217,119,6,0.6)] transition hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-[0_14px_40px_-6px_rgba(217,119,6,0.7)]"
            >
              {t('site_cta_fund')}
              <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a
              href={mailto('Partnership — Linda Afya')}
              className="min-h-tap inline-flex items-center rounded-xl bg-white/95 px-5 py-2.5 font-bold text-brand transition hover:bg-white"
            >
              {t('site_cta_partner')}
            </a>
            <a
              href={mailto('Hello — Linda Afya')}
              className="min-h-tap inline-flex items-center rounded-xl border border-white/50 px-5 py-2.5 font-bold text-white transition hover:bg-white/10"
            >
              {t('site_cta_connect')}
            </a>
          </div>
          <a
            href={mailto('Proposal & budget request — Linda Afya')}
            className="mt-5 inline-block text-sm font-semibold text-white/85 underline underline-offset-2 hover:text-white"
          >
            {t('site_cta_proposal')} →
          </a>
        </div>
      </section>
    </SiteShell>
  )
}
