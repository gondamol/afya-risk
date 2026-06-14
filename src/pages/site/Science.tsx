import { Link } from 'react-router-dom'
import { SiteShell } from '../../components/SiteShell'
import { SiteIcon } from '../../components/SiteIcons'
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
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand">
          <SiteIcon name="evidence" className="h-3.5 w-3.5" />
          {t('site_evidence_title')}
        </span>
        <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          {t('science_title')}
        </h1>
        <p className="mt-3 max-w-2xl text-pretty text-gray-600">{t('science_intro')}</p>
      </header>

      {/* Evidence cards */}
      <ol className="mt-8 grid gap-4 sm:grid-cols-2">
        {EVIDENCE.map((e, i) => {
          const href = /^10\./.test(e.id) ? `${DOI_BASE}${e.id}` : e.id
          return (
            <li
              key={i}
              className="flex flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="text-pretty font-semibold leading-snug text-gray-900">{e.claim[lang]}</p>
              </div>
              <p className="mt-3 text-xs leading-snug text-gray-500">
                <span className="font-semibold uppercase tracking-wide text-brand">{t('science_source')}</span>
                <br />
                {e.source}
              </p>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={e.id}
                className="min-h-tap mt-3 inline-flex items-center gap-1.5 self-start rounded-full border border-brand/30 px-3.5 py-1.5 text-xs font-semibold text-brand transition-colors hover:bg-brand/5"
              >
                {t('science_view_study')}
                <span aria-hidden="true">↗</span>
                <span className="sr-only">{t('science_opens_new_tab')}</span>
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
