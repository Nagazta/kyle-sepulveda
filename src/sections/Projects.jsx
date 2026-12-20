import { studies } from "../data/studies";
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <span className="section-eyebrow">Academic &amp; personal work</span>
        <h2>Featured projects</h2>
        <div className={styles.grid}>
          {studies.map(s => <ProjectCard key={s.id} study={s} project={projects.find(p => p.id === s.id)} />)}
        </div>
        <details className={styles.more}>
          <summary>More projects</summary>
          {projects.filter(p => !p.images).map(p => (
            <article key={p.id}>
              <h3><a href={p.github}>{p.title} ↗</a></h3>
              <p>{p.description}</p>
              {p.demo && <a href={p.demo}>View demo ↗</a>}
            </article>
          ))}
        </details>
      </div>
    </section>
  );
}
