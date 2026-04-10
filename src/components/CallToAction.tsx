import { useNavigate } from 'react-router-dom'
import styles from './CallToAction.module.css'

export default function CallToAction() {
  const navigate = useNavigate()

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Ready to Level Up Your Dancing?</h2>
      <p className={styles.sub}>
        Join Dance Note and start getting AI-powered feedback on your performances today.
      </p>
      <button className="btn-primary" onClick={() => navigate('/register')}>
        Get Started Free
      </button>
    </section>
  )
}
