import { useInView } from '../../hooks/useInView';
import ProjectCard from './ProjectCard';
import styles from './Projects.module.scss';

const PROJECTS = [
  {
    title: 'Lugunica',
    link: "https://www.figma.com/design/ca5qU5Ira9J9hoPQSHzgJU/Projects?node-id=2018-116&t=HaibMJR7jzygoTPE-1",
    description:
      'University UX/UI project based on a fantasy concept of a magical academy with an application system for students.',
    gradient: 'linear-gradient(135deg, #6C5CE7, #A29BFE)',
    previewText: 'University Project',
    details: [
      { label: 'Concept', text: 'Magical academy platform where users can explore and apply for admission' },
      { label: 'Features', text: 'Application flow, academy overview, structured content for different user types' },
      { label: 'Process', text: 'Concept development → Wireframes → UI design → Interactive prototype' },
    ],
    tags: ['UX Research', 'Wireframing', 'UI Design', 'Prototyping'],
  },
  {
    title: 'Yandex Test Assignment',
    description:
      'Test task focused on creating a landing page for a themed event with clear structure and engaging presentation.',
    link: "https://www.figma.com/design/ca5qU5Ira9J9hoPQSHzgJU/Projects?node-id=0-1&t=HaibMJR7jzygoTPE-1",
    gradient: 'linear-gradient(135deg, #0984E3, #74B9FF)',
    previewText: 'Yandex Assignment',
    details: [
      { label: 'Task', text: 'Design a landing page for Yandex Pet Day event' },
      { label: 'Approach', text: 'Built engaging layout, clear CTA blocks, and logical content hierarchy' },
      { label: 'Result', text: 'Modern landing page with strong visual identity and user-friendly flow' },
    ],
    tags: ['Landing Page', 'UX', 'UI Design', 'Visual Design'],
  },
  {
    title: 'Commercial Project (NDA)',
    description:
      'Commercial web project for a European logistics company focused on building a full-featured service platform.',
    gradient: 'linear-gradient(135deg, #2D3436, #636E72)',
    previewText: 'NDA Project',
    details: [
      { label: 'Scope', text: 'Website for cargo transportation across Europe (EN/DE languages)' },
      { label: 'Structure', text: 'Full information architecture, order system, filtering, and user profiles' },
      { label: 'Design', text: 'Designed both mobile and laptop versions with responsive layouts' },
    ],
    tags: ['Web Design', 'Logistics', 'Responsive', 'UX Systems'],
  },
];

export default function Projects() {
  const [ref, isVisible] = useInView();

  return (
    <section className={styles.projects} id="projects">
      <div ref={ref} className={`${styles.container} ${isVisible ? styles.visible : ''}`}>
        <span className={styles.label}>Projects</span>
        <h2 className={styles.heading}>Selected Work</h2>
        <p className={styles.subtitle}>
          Case studies showcasing my UX process, problem-solving approach, and
          design thinking.
        </p>

        <div className={styles.grid}>
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
