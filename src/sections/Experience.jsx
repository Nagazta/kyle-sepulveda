import { profile } from '../data/profile';

export default function Experience() {
  const job = profile.employment;
  return (
    <section id="experience" className="work">
      <div className="container">
        <div>
          <span className="section-eyebrow">Work experience</span>
          <h2>{job.title} at {job.organization}</h2>
          <p>{job.date}</p>
        </div>
        <div>
          <p>{job.description}</p>
          <a className="textLink" href="#lab">Explore my personal QA lab ↓</a>
        </div>
      </div>
    </section>
  );
}
