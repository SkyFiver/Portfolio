import { useInView } from '../../hooks/useInView';
import styles from './Strengths.module.scss';

const STRENGTHS = [
  { icon: '💬', label: 'Communication' },
  { icon: '🔍', label: 'Attention to Detail' },
  { icon: '✅', label: 'Responsibility' },
  { icon: '🚀', label: 'Fast Learning' },
  { icon: '🧠', label: 'Analytical Thinking' },
];

export default function Strengths() {
  const [ref, isVisible] = useInView();

  return (
    <section className={styles.strengths}>
      <div ref={ref} className={`${styles.container} ${isVisible ? styles.visible : ''}`}>
        <span className={styles.label}>Strengths</span>
        <h2 className={styles.heading}>Personal Qualities</h2>

        <div className={styles.grid}>
          {STRENGTHS.map(({ icon, label }) => (
            <div key={label} className={styles.card}>
              <span className={styles.icon}>{icon}</span>
              <span className={styles.cardLabel}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
