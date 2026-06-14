import { Link, NavLink } from 'react-router-dom'
import { useI18n } from '../i18n/I18nContext'
import { LangToggle } from './LangToggle'
import { BRAND, DISCLAIMER, GITHUB_URL } from '../site/content'

/** Public marketing/science site chrome for Linda Afya. Wraps the landing,
 *  science, and insights pages with a shared header nav (incl. a GitHub link)
 *  and a footer carrying the standing safe-claim disclaimer. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const { t, lang } = useI18n()

  const navLink = ({ isActive }: { isActive: boolean }) =>
    `min-h-tap px-2 py-1 text-sm font-semibold ${isActive ? 'text-white' : 'text-white/70'}`

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-br from-brand to-brand-dark text-white">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
          <Link to="/about" className="mr-auto flex items-center gap-2">
            <span className="text-xl font-extrabold tracking-tight">{BRAND.name}</span>
          </Link>
          <nav className="flex items-center gap-1">
            <NavLink to="/about" className={navLink} end>
              {t('site_nav_home')}
            </NavLink>
            <NavLink to="/science" className={navLink}>
              {t('site_nav_science')}
            </NavLink>
            <NavLink to="/insights" className={navLink}>
              {t('site_nav_insights')}
            </NavLink>
            <NavLink to="/docs" className={navLink}>
              {t('site_nav_docs')}
            </NavLink>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-tap px-2 py-1 text-sm font-semibold text-white/70 hover:text-white"
              aria-label={t('site_nav_github')}
            >
              GitHub ↗
            </a>
          </nav>
          <LangToggle />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6">{children}</main>

      <footer className="mt-8 border-t bg-white">
        <div className="mx-auto max-w-3xl space-y-3 px-4 py-6 text-sm text-gray-600">
          <p className="rounded-xl bg-amber-50 p-3 text-amber-900">⚠ {DISCLAIMER[lang]}</p>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-brand">{BRAND.name}</span>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand underline"
            >
              {t('site_footer_opensource')} ↗
            </a>
          </div>
          <p className="text-xs text-gray-500">{t('site_seeking')}</p>
        </div>
      </footer>
    </div>
  )
}
