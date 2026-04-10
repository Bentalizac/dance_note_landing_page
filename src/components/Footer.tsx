import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.brand}>Dance Note</span>
      <span className={styles.copy}>© {new Date().getFullYear()} Dance Note. All rights reserved.</span>
      <div className={styles.links}>
        <Link to="/privacy">Privacy Policy</Link>
        <Link to="/terms">Terms of Service</Link>
      </div>
    </footer>
  )
}
