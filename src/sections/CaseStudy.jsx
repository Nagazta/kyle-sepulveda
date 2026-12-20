import { useEffect } from 'react';
import { projects, screenshots } from '../data/projects';
import { studies } from '../data/studies';
import Gallery from '../components/Gallery';

export default function CaseStudy({ study }) {
  const project = projects.find(p => p.id === study.id);
  const next = studies[(studies.indexOf(study) + 1) % studies.length];
  useEffect(() => { document.title = project.title + ' | Kyle Sepulveda'; }, [project]);
  return (
    <article className="container study">
      <a className="textLink" href={'/#' + study.slug}>← All projects</a>
      <header>
        <div>
          <span className="section-eyebrow">{project.category} · {project.role}</span>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
          <strong>{Object.values(project.tech).join(', ')}</strong>
          <div className="linkRow">
            {project.demo && <a href={project.demo}>Visit website ↗</a>}
            {project.github && <a href={project.github}>GitHub ↗</a>}
          </div>
        </div>
        <Gallery title={project.title} images={screenshots(project)} />
      </header>
      <div className="studyBody">
        <h2>{study.focus}</h2>
        <p>{study.contribution}</p>
        <h3>Design decision</h3>
        <p>{study.decision}</p>
        <ol className="flow" aria-label="System workflow">
          {study.flow.map(step => <li key={step}>{step}</li>)}
        </ol>
        <h3>Verification</h3>
        <p>{study.result}</p>
        {study.proof && <a className="textLink" href={study.proof}>{study.proofLabel} ↗</a>}
        <h3>Engineering takeaway</h3>
        <p>{study.takeaway}</p>
        <div className="linkRow">
          <a href="/#lab">QA Engineering Lab</a>
          <a href={'/?case=' + next.slug}>Next · {projects.find(p => p.id === next.id).title} →</a>
        </div>
      </div>
    </article>
  );
}
