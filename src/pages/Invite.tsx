import { useState, useEffect, FormEvent } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { inviteLookup, registerWithInvite, InviteLookupResponse } from '../services/api'
import styles from './Auth.module.css'

interface FormErrors {
  username?: string
  password?: string
}

function validate(username: string, password: string): FormErrors {
  const errs: FormErrors = {}
  if (!username) errs.username = 'Username is required.'
  else if (username.length < 3 || username.length > 50)
    errs.username = 'Username must be 3–50 characters.'
  if (!password) errs.password = 'Password is required.'
  else if (password.length < 8) errs.password = 'Password must be at least 8 characters.'
  return errs
}

type LookupState =
  | { status: 'loading' }
  | { status: 'invalid' }
  | { status: 'valid'; invite: InviteLookupResponse }

export default function Invite() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const token = searchParams.get('token') ?? ''

  const [lookup, setLookup] = useState<LookupState>({ status: 'loading' })
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!token) {
      setLookup({ status: 'invalid' })
      return
    }
    inviteLookup(token)
      .then((invite) => setLookup({ status: 'valid', invite }))
      .catch(() => setLookup({ status: 'invalid' }))
  }, [token])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const errs = validate(username, password)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setLoading(true)
    setServerError('')
    try {
      await registerWithInvite({ token, username, password })
      setDone(true)
    } catch (err: unknown) {
      const e = err as { status?: number; message?: string }
      if (e.status === 409) {
        setServerError('Username already taken. Choose a different one.')
      } else {
        setServerError(e.message ?? 'Registration failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  if (lookup.status === 'loading') {
    return (
      <div className={styles.page}>
        <div className={styles.card}>
          <p className={styles.loadingText}>Validating invite…</p>
        </div>
      </div>
    )
  }

  if (lookup.status === 'invalid') {
    return (
      <div className={styles.page}>
        <div className={styles.card}>
          <h1 className={styles.title}>Invite Not Found</h1>
          <p className={styles.errorDesc}>
            This invite link is invalid or has expired. Ask your coach to send a new one.
          </p>
          <Link to="/register" className="btn-secondary" style={{ display: 'inline-block', marginTop: '1rem', textAlign: 'center' }}>
            Sign up without an invite
          </Link>
        </div>
      </div>
    )
  }

  if (done) {
    return (
      <div className={styles.page}>
        <div className={styles.card}>
          <h1 className={styles.title}>You're in!</h1>
          <p className={styles.subtitle}>
            Account created and added to <strong>{lookup.invite.group_name}</strong>.
            The app is coming soon — we'll be in touch when it's ready.
          </p>
          <div className={styles.storeButtons}>
            <div className={styles.storeBadge}>App Store — Coming Soon</div>
            <div className={styles.storeBadge}>Google Play — Coming Soon</div>
          </div>
          <button className="btn-secondary" onClick={() => navigate('/')}>
            Back to home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Accept Invite</h1>
        <p className={styles.inviteGroup}>
          You've been invited to join <strong>{lookup.invite.group_name}</strong>.
        </p>

        {serverError && <div className="server-error">{serverError}</div>}

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className="form-field">
            <label htmlFor="username">Choose a username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              aria-invalid={!!errors.username}
              autoComplete="username"
              autoFocus
            />
            {errors.username && <span className="field-error">{errors.username}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="password">Create a password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={!!errors.password}
              autoComplete="new-password"
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Creating account…' : 'Accept Invite'}
          </button>
        </form>
      </div>

      <button className={styles.backBtn} onClick={() => navigate('/')}>
        ← Back to home
      </button>
    </div>
  )
}
