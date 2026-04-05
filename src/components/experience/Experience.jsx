import { useInView } from '../../hooks/useInView';
import styles from './Experience.module.scss';

const RESPONSIBILITIES = [
  'Website design and landing page creation',
  'UX structure and information architecture',
  'Client requirements analysis and communication',
  'Task tracking and workflow management with Jira',
  'Collaboration with developers for implementation',
];

export default function Experience() {
  const [ref, isVisible] = useInView();

  return (
    <section className={styles.experience} id="experience">
      <div ref={ref} className={`${styles.container} ${isVisible ? styles.visible : ''}`}>
        <span className={styles.label}>Experience</span>
        <h2 className={styles.heading}>Work History</h2>

        <div className={styles.card}>
          <div className={styles.timeline}>
            <div className={styles.dot} />
            <div className={styles.line} />
          </div>

          <div className={styles.content}>
            <div className={styles.header}>
              <div>
                <h3 className={styles.role}>Web Designer</h3>
                <p className={styles.company}>SquadReadyIT</p>
              </div>
              <span className={styles.period}>2025 · 8 months</span>
            </div>

            <ul className={styles.list}>
              {RESPONSIBILITIES.map((item, i) => (
                <li key={i} className={styles.item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
