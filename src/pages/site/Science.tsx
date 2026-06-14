import { SiteShell } from '../../components/SiteShell'
import { useI18n } from '../../i18n/I18nContext'
import { EVIDENCE, GITHUB_URL } from '../../site/content'

const DOI_BASE = 'https://doi.org/'

/** Public evidence page (/science). The strongest, verified evidence points,
 *  each linked to its peer-reviewed source. Careful framing: screening not
 *  diagnosis; remission a goal under study. */
export function Science() {
  const { t, lang } = useI18n()
  return (
    <SiteShell>
      <h1 className="text-2xl font-extrabold text-brand">{t('science_title')}</h1>
      <p className="mt-2 text-gray-700">{t('science_intro')}</p>

      <ol className="mt-5 space-y-3">
        {EVIDENCE.map((e, i) => {
          const href = /^10\./.test(e.id) ? `${DOI_BASE}${e.id}` : e.id
          return (
            <li key={i} className="card">
              <p className="font-semibold text-gray-900">{e.claim[lang]}</p>
              <p className="mt-2 text-xs text-gray-500">
                {t('science_source')}: {e.source} ·{' '}
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand underline"
                >
                  {e.id} ↗
                </a>
              </p>
            </li>
          )
        })}
      </ol>

      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary mt-6 inline-block"
      >
        {t('science_more_docs')} ↗
      </a>
    </SiteShell>
  )
}
