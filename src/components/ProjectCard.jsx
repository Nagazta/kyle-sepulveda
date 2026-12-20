import { screenshots } from "../data/projects";
import Gallery from './Gallery';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project, study }) {
  const { title, category, role, description, tech, github, demo } = project;
  return (
    <article id={study.slug} className={styles.card}>
      <Gallery title={title} images={screenshots(project)} />
      <div className={styles.content}>
        <span className="section-eyebrow">{category} · {role}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className={styles.meta}>
          <a className="caseLink" href={"/?case=" + study.slug} aria-label={title + " case study"}>Case study →</a>
          <span>{Object.values(tech).join(', ')}</span>
          {demo && <a href={demo} aria-label={title + " website"}>Website ↗</a>}
          {github && <a href={github} aria-label={title + ' on GitHub'}>GitHub ↗</a>}
        </div>
      </div>
    </article>
  );
}
