import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { useI18n } from '../i18n/I18nContext'
import { LangToggle } from './LangToggle'
import { SyncStatus } from './SyncStatus'

interface Props {
  children: ReactNode
  title?: string
  onBack?: () => void
}

/** App chrome: brand header with back, sync status, language toggle, sign-out. */
export function Layout({ children, title, onBack }: Props) {
  const { t } = useI18n()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-gray-50">
      <header className="sticky top-0 z-10 bg-brand px-3 py-2 text-white shadow">
        <div className="flex items-center gap-2">
          {onBack ? (
            <button onClick={onBack} className="min-h-tap min-w-tap text-xl" aria-label={t('back')}>
              ←
            </button>
          ) : null}
          <h1 className="flex-1 truncate text-lg font-bold">{title ?? t('app_name')}</h1>
          <SyncStatus />
          <LangToggle />
        </div>
      </header>

      <main className="flex-1 p-4">{children}</main>

      {user ? (
        <footer className="flex items-center justify-between border-t bg-white px-4 py-2 text-sm text-gray-500">
          <span className="truncate">{user.name}</span>
          <button
            onClick={() => {
              logout()
              navigate('/login')
            }}
            className="min-h-tap font-semibold text-brand"
          >
            {t('logout')}
          </button>
        </footer>
      ) : null}
    </div>
  )
}
