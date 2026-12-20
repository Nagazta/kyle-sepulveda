import Gallery from './Gallery';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project }) {
  const { title, category, role, description, tech, github, demo, images } = project;
  return (
    <article className={styles.card}>
      <Gallery title={title} images={images.map(([file, caption]) => ({
        src: '/projects/' + file + '.webp', caption,
      }))} />
      <div className={styles.content}>
        <span className="section-eyebrow">{category} · {role}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className={styles.meta}>
          <span>{Object.values(tech).join(', ')}</span>
          {demo && <a href={demo} aria-label={title + " website"}>Website ↗</a>}
          {github && <a href={github} aria-label={title + ' on GitHub'}>GitHub ↗</a>}
        </div>
      </div>
    </article>
  );
}
