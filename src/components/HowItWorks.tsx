import styles from './HowItWorks.module.css'

const STEPS = [
  {
    number: '01',
    title: 'Upload',
    description: 'Record your practice session and upload the video to Dance Note from any device.',
  },
  {
    number: '02',
    title: 'Analyze',
    description: 'Our AI processes the video and identifies areas for improvement with frame-level precision.',
  },
  {
    number: '03',
    title: 'Review & Improve',
    description: 'Read your personalized feedback, track your progress, and repeat.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <h2 className={styles.heading}>How It Works</h2>
      <div className={styles.steps}>
        {STEPS.map((s, i) => (
          <div key={s.number} className={styles.step}>
            <div className={styles.number}>{s.number}</div>
            <h3 className={styles.stepTitle}>{s.title}</h3>
            <p className={styles.stepDesc}>{s.description}</p>
            {i < STEPS.length - 1 && <div className={styles.connector} />}
          </div>
        ))}
      </div>
    </section>
  )
}
