import { Link } from 'react-router-dom'
import { SiteShell } from '../../components/SiteShell'
import { useI18n } from '../../i18n/I18nContext'
import { EVIDENCE, GITHUB_URL } from '../../site/content'

const DOI_BASE = 'https://doi.org/'
const CONTACT_EMAIL = 'info@gpakgirls.org'

/** Public evidence page (/science). Each claim links to its verified
 *  peer-reviewed source. Careful framing: screening not diagnosis; remission a
 *  goal under study. */
export function Science() {
  const { t, lang } = useI18n()
  return (
    <SiteShell>
      {/* Header */}
      <header className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm">
        <span className="inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand">
          📚 {t('site_evidence_title')}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">{t('science_title')}</h1>
        <p className="mt-3 max-w-2xl text-gray-600">{t('science_intro')}</p>
      </header>

      {/* Evidence cards */}
      <ol className="mt-8 grid gap-4 sm:grid-cols-2">
        {EVIDENCE.map((e, i) => {
          const href = /^10\./.test(e.id) ? `${DOI_BASE}${e.id}` : e.id
          return (
            <li
              key={i}
              className="rounded-2xl border border-gray-100 border-l-4 border-l-brand bg-white p-5 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-brand/10 text-sm font-bold text-brand">
                  {i + 1}
                </span>
                <p className="font-semibold leading-snug text-gray-900">{e.claim[lang]}</p>
              </div>
              <p className="mt-3 text-xs text-gray-500">
                {t('science_source')}: {e.source}
              </p>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent-dark hover:bg-accent/20"
              >
                {e.id} ↗
              </a>
            </li>
          )
        })}
      </ol>

      {/* CTA */}
      <section className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-brand/5 p-5">
        <p className="font-semibold text-gray-800">{t('site_cta_involved')}</p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="min-h-tap inline-flex items-center rounded-xl bg-accent px-4 py-2 font-bold text-white transition hover:bg-accent-dark"
          >
            {t('site_contact')}
          </a>
          <Link
            to="/insights"
            className="min-h-tap inline-flex items-center rounded-xl border border-brand px-4 py-2 font-bold text-brand transition hover:bg-brand/5"
          >
            {t('site_nav_insights')}
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-tap inline-flex items-center rounded-xl border border-gray-300 px-4 py-2 font-bold text-gray-700 transition hover:bg-gray-50"
          >
            {t('science_more_docs')} ↗
          </a>
        </div>
      </section>
    </SiteShell>
  )
}
