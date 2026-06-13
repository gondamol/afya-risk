import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Layout } from '../components/Layout'
import {
  publicAuthAvailable,
  signInPublic,
  signOutPublic,
  signUpPublic,
} from '../auth/publicAuth'
import { usePublicSession } from '../auth/usePublicSession'
import { syncSelfScreens } from '../db/selfSync'
import { useI18n } from '../i18n/I18nContext'

/** Public account screen: create an account / sign in to back up and sync the
 *  person's own self-screens and enable re-screen reminders. Fully optional —
 *  the self-screen app works without it. */
export function SelfAccount() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const { user, ready } = usePublicSession()
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)

  const available = publicAuthAvailable()

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setErr(null)
    setMsg(null)
    const res = mode === 'signup' ? await signUpPublic(email, password) : await signInPublic(email, password)
    setBusy(false)
    if (!res.ok) {
      setErr(res.error === 'unconfigured' ? t('self_acct_unavailable') : t('self_acct_failed'))
      return
    }
    if (res.needsConfirm) {
      setMsg(t('self_acct_confirm'))
      return
    }
    // Signed in — reconcile their history, then return home.
    const { getPublicUser } = await import('../auth/publicAuth')
    const u = await getPublicUser()
    if (u) await syncSelfScreens(u.id)
    navigate('/screen')
  }

  async function onSignOut() {
    setBusy(true)
    await signOutPublic()
    setBusy(false)
  }

  return (
    <Layout title={t('self_acct_title')} onBack={() => navigate('/screen')}>
      {!available ? (
        <p className="text-sm text-gray-600">{t('self_acct_unavailable')}</p>
      ) : !ready ? (
        <p className="text-sm text-gray-500">{t('loading')}</p>
      ) : user ? (
        <div>
          <div className="card">
            <p className="text-sm text-gray-500">{t('self_acct_signed_in')}</p>
            <p className="font-semibold">{user.email}</p>
            <p className="mt-2 text-sm text-gray-600">{t('self_acct_synced')}</p>
          </div>
          <button
            className="btn-secondary mt-4 w-full"
            disabled={busy}
            onClick={() => void onSignOut()}
          >
            {t('logout')}
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit}>
          <p className="mb-4 text-sm text-gray-600">{t('self_acct_intro')}</p>

          <label className="label" htmlFor="email">{t('self_acct_email')}</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="field mb-4"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label className="label" htmlFor="pw">{t('self_acct_password')}</label>
          <input
            id="pw"
            type="password"
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            className="field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />

          {err ? <p className="mt-3 text-sm font-semibold text-risk-red">{err}</p> : null}
          {msg ? <p className="mt-3 text-sm font-semibold text-brand">{msg}</p> : null}

          <button type="submit" className="btn-primary mt-6 w-full" disabled={busy}>
            {busy ? t('loading') : mode === 'signup' ? t('self_acct_create') : t('self_acct_signin')}
          </button>

          <button
            type="button"
            className="mt-4 block w-full text-center font-semibold text-brand"
            onClick={() => {
              setMode(mode === 'signup' ? 'signin' : 'signup')
              setErr(null)
              setMsg(null)
            }}
          >
            {mode === 'signup' ? t('self_acct_have') : t('self_acct_new')}
          </button>
        </form>
      )}
    </Layout>
  )
}
