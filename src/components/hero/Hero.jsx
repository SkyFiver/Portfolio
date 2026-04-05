import { useInView } from '../../hooks/useInView';
import styles from './Hero.module.scss';

export default function Hero() {
  const [ref, isVisible] = useInView();

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.bgAccent} />
      <div
        ref={ref}
        className={`${styles.content} ${isVisible ? styles.visible : ''}`}
      >
        <p className={styles.greeting}>Hello, I'm</p>
        <h1 className={styles.name}>Ivan Kukharenko</h1>
        <h2 className={styles.title}>UX/UI Designer</h2>
        <p className={styles.tagline}>
          Designing user-centered digital experiences
        </p>
        <p className={styles.description}>
          IT student with experience in web design, interface structuring, and
          usability testing. Focused on creating intuitive and user-friendly
          interfaces.
        </p>
        <div className={styles.actions}>
          <button
            className={styles.btnPrimary}
            onClick={() => scrollTo('#projects')}
          >
            View Projects
          </button>
          <button
            className={styles.btnOutline}
            onClick={() => scrollTo('#contact')}
          >
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
}
