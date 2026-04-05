import { useInView } from '../../hooks/useInView';
import styles from './About.module.scss';

const SKILLS = [
  'UX Thinking',
  'Wireframing',
  'Interface Design',
  'Usability Testing',
  'Basic Frontend Understanding',
];

export default function About() {
  const [ref, isVisible] = useInView();

  return (
    <section className={styles.about} id="about">
      <div ref={ref} className={`${styles.container} ${isVisible ? styles.visible : ''}`}>
        <div className={styles.textBlock}>
          <span className={styles.label}>About Me</span>
          <h2 className={styles.heading}>
            Passionate about creating meaningful experiences
          </h2>
          <p className={styles.bio}>
            I'm a student at Omsk State Technical University studying Information
            Systems and Technologies. My passion lies in UX/UI design, web
            development, and product thinking.
          </p>
          <p className={styles.bio}>
            I believe great design starts with understanding people. I focus on
            research-driven decisions, clear information architecture, and
            intuitive interfaces that solve real problems.
          </p>
        </div>

        <div className={styles.skillsBlock}>
          <h3 className={styles.skillsTitle}>Core Skills</h3>
          <div className={styles.skills}>
            {SKILLS.map((skill) => (
              <span key={skill} className={styles.tag}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
