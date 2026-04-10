import { useState, FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authLogin } from '../services/api'
import { APP_URL } from '../config'
import styles from './Auth.module.css'

interface Errors {
  email?: string
  password?: string
}

function validate(email: string, password: string): Errors {
  const errs: Errors = {}
  if (!email) errs.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email address.'
  if (!password) errs.password = 'Password is required.'
  return errs
}

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const errs = validate(email, password)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setLoading(true)
    setServerError('')
    try {
      await authLogin({ email, password })
      window.location.href = APP_URL
    } catch (err: unknown) {
      const e = err as { message?: string }
      setServerError(e.message ?? 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Log In</h1>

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
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={!!errors.password}
              autoComplete="current-password"
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Logging in…' : 'Log In'}
          </button>
        </form>

        <div className={styles.footer}>
          <span>
            Don't have an account? <Link to="/register">Sign up</Link>
          </span>
          <span>
            <Link to="/forgot-password">Forgot password?</Link>
          </span>
        </div>
      </div>

      <button className={styles.backBtn} onClick={() => navigate('/')}>
        ← Back to home
      </button>
    </div>
  )
}
