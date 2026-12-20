import { experiences } from '../data/experience';

export default function About() {
  const [previous, current] = experiences.filter(e => e.type === 'education');
  return (
    <section id="about" className="background">
      <div className="container">
        <div>
          <span className="section-eyebrow">About me</span>
          <h2>From games to testing</h2>
          <p>Games got me curious about programming. Building my own projects made me curious about what happens when things go wrong. If a cashier loses internet halfway through a sale, does the till still record the right amount?</p>
          <h3>{current.title}</h3>
          <p>{current.organization}<br />{current.description}</p>
          <small>Previously at {previous.organization} · {previous.date}</small>
        </div>
        <div>
          <span className="section-eyebrow">Community involvement</span>
          <ul className="community">
            {experiences.filter(e => e.type === 'volunteer').map(e => (
              <li key={e.id}>
                <strong>{e.id === 4 ? <a href="https://gdg.community.dev/gdg-cebu/">GDG Cebu ↗</a> : e.organization}</strong>
                <span>{e.title}</span><small>{e.date}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
