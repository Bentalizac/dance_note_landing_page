import { useState, useEffect, FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { inviteLookup, registerWithInvite } from '../services/api'
import { APP_URL } from '../config'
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
  | { status: 'valid'; email: string }

export default function Invite() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') ?? ''

  const [lookup, setLookup] = useState<LookupState>({ status: 'loading' })
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!token) {
      setLookup({ status: 'invalid' })
      return
    }
    inviteLookup(token)
      .then((res) => {
        if (res.valid) setLookup({ status: 'valid', email: res.email })
        else setLookup({ status: 'invalid' })
      })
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
      await registerWithInvite({
        token,
        username,
        password,
        first_name: firstName || undefined,
        last_name: lastName || undefined,
      })
      window.location.href = APP_URL
    } catch (err: unknown) {
      const e = err as { message?: string }
      setServerError(e.message ?? 'Registration failed. Please try again.')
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
          <h1 className={styles.title}>Invalid Invite</h1>
          <p className={styles.errorDesc}>
            This invite link is invalid or has expired.
          </p>
          <Link to="/register" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem' }}>
            Sign up without invite
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Accept Invite</h1>
        <p className={styles.inviteEmail}>Invited as <strong>{lookup.email}</strong></p>

        {serverError && <div className="server-error">{serverError}</div>}

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={lookup.email}
              readOnly
              style={{ opacity: 0.7, cursor: 'not-allowed' }}
            />
          </div>

          <div className="form-field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              aria-invalid={!!errors.username}
              autoComplete="username"
            />
            {errors.username && <span className="field-error">{errors.username}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="password">Password</label>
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

          <div className={styles.nameRow}>
            <div className="form-field">
              <label htmlFor="firstName">First Name <span className={styles.optional}>(optional)</span></label>
              <input
                id="firstName"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                autoComplete="given-name"
              />
            </div>
            <div className="form-field">
              <label htmlFor="lastName">Last Name <span className={styles.optional}>(optional)</span></label>
              <input
                id="lastName"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                autoComplete="family-name"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Creating account…' : 'Accept Invite'}
          </button>
        </form>
      </div>
    </div>
  )
}
