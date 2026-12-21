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
          <h3>{job.scope}</h3>
          <ul>
            {job.responsibilities.map(task => <li key={task}>{task}</li>)}
          </ul>
          <a className="textLink" href="#lab">See QA examples from my personal projects ↓</a>
        </div>
      </div>
    </section>
  );
}
