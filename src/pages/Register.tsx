import { useState, FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authRegister, authLogin, updateUserInfo } from '../services/api'
import { APP_URL } from '../config'
import styles from './Auth.module.css'

interface Errors {
  email?: string
  username?: string
  password?: string
}

function validate(email: string, username: string, password: string): Errors {
  const errs: Errors = {}
  if (!email) errs.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email address.'
  if (!username) errs.username = 'Username is required.'
  else if (username.length < 3 || username.length > 50)
    errs.username = 'Username must be 3–50 characters.'
  if (!password) errs.password = 'Password is required.'
  else if (password.length < 8) errs.password = 'Password must be at least 8 characters.'
  return errs
}

export default function Register() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const errs = validate(email, username, password)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setLoading(true)
    setServerError('')
    try {
      await authRegister({ email, username, password })
      const { access_token } = await authLogin({ email, password })
      if (firstName || lastName) {
        await updateUserInfo(
          { first_name: firstName || undefined, last_name: lastName || undefined },
          access_token
        )
      }
      window.location.href = APP_URL
    } catch (err: unknown) {
      const e = err as { status?: number; message?: string }
      if (e.status === 409) {
        setServerError('An account with that email or username already exists.')
      } else if (e.status === 400) {
        setServerError(e.message ?? 'Invalid registration data.')
      } else {
        setServerError(e.message ?? 'Registration failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Create Account</h1>

        {serverError && <div className="server-error">{serverError}</div>}

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!errors.email}
              autoComplete="email"
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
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
            {loading ? 'Creating account…' : 'Get Started Free'}
          </button>
        </form>

        <div className={styles.footer}>
          Already have an account? <Link to="/login">Log in</Link>
        </div>
      </div>

      <button className={styles.backBtn} onClick={() => navigate('/')}>
        ← Back to home
      </button>
    </div>
  )
}
