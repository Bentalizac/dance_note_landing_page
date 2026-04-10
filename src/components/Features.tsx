import styles from './Features.module.css'

const FEATURES = [
  {
    title: 'Video Upload',
    description: 'Upload practice recordings from any device in seconds.',
  },
  {
    title: 'AI Analysis',
    description: 'Our model analyzes posture, timing, and technique frame by frame.',
  },
  {
    title: 'Routine Tracking',
    description: 'Organize your routines and monitor how each one evolves.',
  },
  {
    title: 'Detailed Feedback',
    description: 'Receive timestamped, actionable notes on every performance.',
  },
  {
    title: 'Progression History',
    description: 'See a visual timeline of your improvement over weeks and months.',
  },
  {
    title: 'Secure & Private',
    description: 'Your videos are encrypted and visible only to you.',
  },
]

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <h2 className={styles.heading}>Everything You Need to Improve Faster</h2>
      <div className={styles.grid}>
        {FEATURES.map((f) => (
          <div key={f.title} className={styles.card}>
            <h3 className={styles.cardTitle}>{f.title}</h3>
            <p className={styles.cardDesc}>{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
