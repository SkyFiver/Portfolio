import { useInView } from '../../hooks/useInView';
import styles from './Contact.module.scss';

const CONTACT_INFO = [
  { label: 'Email', value: 'ivan.kyxarenko@yandex.ru', href: 'mailto:ivan.kyxarenko@yandex.ru' },
  { label: 'Phone', value: '+7 (923) 767-00-90', href: 'tel:+79237670090' },
  { label: 'Location', value: 'Omsk, Russia', href: null },
];

export default function Contact() {
  const [ref, isVisible] = useInView();

  return (
    <section className={styles.contact} id="contact">
      <div ref={ref} className={`${styles.container} ${isVisible ? styles.visible : ''}`}>
        <span className={styles.label}>Contact</span>
        <h2 className={styles.heading}>Let's work together</h2>
        <p className={styles.subtitle}>
          I'm open to internship and full-time opportunities. Feel free to reach
          out if you'd like to collaborate.
        </p>

        <div className={styles.info}>
          {CONTACT_INFO.map(({ label, value, href }) => (
            <div key={label} className={styles.infoItem}>
              <span className={styles.infoLabel}>{label}</span>
              {href ? (
                <a href={href} className={styles.infoValue}>
                  {value}
                </a>
              ) : (
                <span className={styles.infoValue}>{value}</span>
              )}
            </div>
          ))}
        </div>

        <a href="mailto:ivan.kyxarenko@yandex.ru" className={styles.cta}>
          Get In Touch
        </a>
      </div>
    </section>
  );
}
