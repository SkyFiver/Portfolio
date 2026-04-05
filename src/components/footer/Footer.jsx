import styles from './Footer.module.scss';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <span className={styles.name}>Ivan Kukharenko</span>
        <span className={styles.copy}>
          &copy; {year} &middot; Designed & built with care
        </span>
      </div>
    </footer>
  );
}
