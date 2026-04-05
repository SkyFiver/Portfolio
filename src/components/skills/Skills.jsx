import { useInView } from '../../hooks/useInView';
import styles from './Skills.module.scss';

const SKILL_GROUPS = [
  {
    title: 'Design',
    items: ['Figma', 'UX/UI Design', 'Wireframing'],
  },
  {
    title: 'Development',
    items: ['Basic React', 'HTML/CSS'],
  },
  {
    title: 'Tools',
    items: ['Visual Studio Code', 'Visual Studio', 'Android Studio', 'Jira'],
  },
];

export default function Skills() {
  const [ref, isVisible] = useInView();

  return (
    <section className={styles.skills} id="skills">
      <div ref={ref} className={`${styles.container} ${isVisible ? styles.visible : ''}`}>
        <span className={styles.label}>Skills</span>
        <h2 className={styles.heading}>Tools & Technologies</h2>

        <div className={styles.grid}>
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className={styles.card}>
              <h3 className={styles.cardTitle}>{group.title}</h3>
              <ul className={styles.list}>
                {group.items.map((item) => (
                  <li key={item} className={styles.item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
