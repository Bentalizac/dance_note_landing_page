import { Link, useNavigate } from 'react-router-dom'
import styles from './Nav.module.css'

export default function Nav() {
  const navigate = useNavigate()

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>
        Dance Note
      </Link>
      <div className={styles.links}>
        <a href="#features">Features</a>
        <a href="#how-it-works">How It Works</a>
      </div>
      <div className={styles.actions}>
        <button className="btn-secondary" onClick={() => navigate('/login')}>
          Log In
        </button>
        <button className="btn-primary" onClick={() => navigate('/register')}>
          Get Started
        </button>
      </div>
    </nav>
  )
}
