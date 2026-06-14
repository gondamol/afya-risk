import { Link, useParams } from 'react-router-dom'
import { SiteShell } from '../../components/SiteShell'
import { useI18n } from '../../i18n/I18nContext'
import { DOC_TOPICS } from '../../site/docs'
import { GITHUB_URL } from '../../site/content'

/** Documentation hub index (/docs) — a card per topic. */
export function DocsHub() {
  const { t, lang } = useI18n()
  return (
    <SiteShell>
      <h1 className="text-2xl font-extrabold text-brand">{t('docs_title')}</h1>
      <p className="mt-1 text-gray-700">{t('docs_intro')}</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {DOC_TOPICS.map((d) => (
          <li key={d.id}>
            <Link to={`/docs/${d.id}`} className="card flex h-full items-start gap-3 active:bg-gray-50">
              <span className="text-2xl">{d.icon}</span>
              <span>
                <span className="block font-bold text-brand">{d.title[lang]}</span>
                <span className="block text-sm text-gray-600">{d.summary[lang]}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary mt-6 inline-block"
      >
        {t('docs_github')} ↗
      </a>
    </SiteShell>
  )
}

/** A single documentation topic (/docs/:id). */
export function DocsTopic() {
  const { t, lang } = useI18n()
  const { topicId } = useParams()
  const topic = DOC_TOPICS.find((d) => d.id === topicId)

  if (!topic) {
    return (
      <SiteShell>
        <p className="text-gray-600">{t('docs_not_found')}</p>
        <Link to="/docs" className="mt-3 inline-block font-semibold text-brand">
          ← {t('docs_title')}
        </Link>
      </SiteShell>
    )
  }

  return (
    <SiteShell>
      <Link to="/docs" className="text-sm font-semibold text-brand">
        ← {t('docs_title')}
      </Link>
      <h1 className="mt-2 flex items-center gap-2 text-2xl font-extrabold text-brand">
        <span>{topic.icon}</span>
        {topic.title[lang]}
      </h1>
      <p className="mt-1 text-gray-700">{topic.summary[lang]}</p>

      <div className="mt-5 space-y-5">
        {topic.sections.map((s, i) => (
          <section key={i}>
            {s.h ? <h2 className="mb-1 font-bold text-gray-900">{s.h[lang]}</h2> : null}
            {s.p ? <p className="text-gray-700">{s.p[lang]}</p> : null}
            {s.bullets ? (
              <ul className="mt-2 space-y-1">
                {s.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2 text-sm text-gray-700">
                    <span className="text-brand">•</span>
                    <span>{b[lang]}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
    </SiteShell>
  )
}
