import { useNavigate } from 'react-router-dom'
import styles from './Hero.module.css'

export default function Hero() {
  const navigate = useNavigate()

  return (
    <section className={styles.hero}>
      <h1 className={styles.headline}>
        Accelerate Your Dance with{' '}
        <span className={styles.accent}>AI Coaching</span>
      </h1>
      <p className={styles.subheadline}>
        Upload your videos, get instant AI-powered feedback, and track your progress
        over time — all in one place.
      </p>
      <div className={styles.ctas}>
        <button className="btn-primary" onClick={() => navigate('/register')}>
          Get Started Free
        </button>
        <a href="#how-it-works" className="btn-secondary" style={{ display: 'inline-block', textAlign: 'center' }}>
          See How It Works
        </a>
      </div>
    </section>
  )
}
