import styles from './ProjectCard.module.scss';

export default function ProjectCard({ project }) {
  return (
    <article className={styles.card}>
      <div
        className={styles.preview}
        style={{ background: project.gradient }}
      >
        <span className={styles.previewLabel}>{project.previewText}</span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>

        <ul className={styles.details}>
          {project.details.map((detail, i) => (
            <li key={i} className={styles.detail}>
              <span className={styles.detailLabel}>{detail.label}</span>
              <span className={styles.detailText}>{detail.text}</span>
            </li>
          ))}
        </ul>

        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>

        <button
  className={styles.btn}
  onClick={() => window.open(project.link, '_blank')}
>
  View Case Study
</button>

      </div>
    </article>
  );
}
