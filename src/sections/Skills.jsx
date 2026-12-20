import { skills } from '../data/skills';

const groups = [
  ['qa', 'Quality engineering', 'QA Lab', '#lab'],
  ['backend', 'Backend development', 'TechnoServe', '/?case=technoserve'],
  ['frontend', 'Frontend development', 'MotoLakbay', '/?case=motolakbay'],
  ['data', 'Databases', 'BisaQuest', '/?case=bisaquest'],
  ['tools', 'Developer tools', 'GitHub', 'https://github.com/Nagazta'],
];

export default function Skills() {
  return (
    <section id="skills" className="toolkit">
      <div className="container">
        <span className="section-eyebrow">Skills</span>
        <h2>Technical toolkit</h2>
        {groups.map(([key, title, label, url]) => (
          <div className="skillRow" key={key}>
            <h3>{title}</h3>
            <p>{skills[key].join(' · ')}</p>
            <a className="textLink" href={url}>{label} ↗</a>
          </div>
        ))}
      </div>
    </section>
  );
}
