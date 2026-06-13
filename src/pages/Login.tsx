import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { LangToggle } from '../components/LangToggle'
import { useI18n } from '../i18n/I18nContext'

export function Login() {
  const { t } = useI18n()
  const { login } = useAuth()
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState(false)
  const [busy, setBusy] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError(false)
    const ok = await login(phone, pin)
    setBusy(false)
    if (ok) navigate('/')
    else setError(true)
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-brand px-6 py-10 text-white">
      <div className="flex justify-end">
        <LangToggle />
      </div>
      <div className="mb-8 mt-6 text-center">
        <h1 className="text-3xl font-extrabold">{t('app_name')}</h1>
        <p className="mt-2 text-white/80">{t('app_tagline')}</p>
      </div>

      <form onSubmit={onSubmit} className="card text-gray-900">
        <h2 className="mb-4 text-xl font-bold">{t('login_title')}</h2>

        <label className="label" htmlFor="phone">
          {t('phone')}
        </label>
        <input
          id="phone"
          type="tel"
          inputMode="tel"
          autoComplete="username"
          className="field mb-4"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <label className="label" htmlFor="pin">
          {t('pin')}
        </label>
        <input
          id="pin"
          type="password"
          inputMode="numeric"
          autoComplete="current-password"
          className="field"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          required
        />

        {error ? <p className="mt-3 text-sm font-semibold text-risk-red">{t('login_failed')}</p> : null}

        <button type="submit" className="btn-primary mt-6 w-full" disabled={busy}>
          {busy ? t('loading') : t('login_btn')}
        </button>

        <Link to="/register" className="mt-4 block text-center font-semibold text-brand">
          {t('register_link')}
        </Link>
      </form>
    </div>
  )
}
