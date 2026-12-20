import { useState } from 'react';
import { artifacts, checks } from '../data/lab';

export default function Lab() {
  const [regression, setRegression] = useState(true);
  const results = checks.map(([name, expected, changed]) => {
    const actual = regression ? changed : expected;
    return { name, expected, actual, pass: actual === expected };
  });
  const passed = results.filter(r => r.pass).length;
  return (
    <section id="lab" className="lab">
      <div className="container">
        <span className="section-eyebrow">Test evidence · Testigo</span>
        <h2>QA Engineering Lab</h2>
        <p>Compare two recorded runs of the same booking checks. The second build deliberately changes the fare and seat count. Both use synthetic data.</p>
        <div className="bench">
          <div className="testRun">
            <div className="switcher" role="group" aria-label="Recorded build">
              {['Baseline', 'Regression'].map((label, i) =>
                <button key={label} aria-pressed={regression === Boolean(i)} onClick={() => setRegression(Boolean(i))}>{label}</button>)}
            </div>
            <div aria-live="polite">
              <h3>{passed} of {checks.length} passed</h3>
              <p>{regression ? 'Hold the release. The API and browser both add a second ₱20 fee, and inventory shows no seats.' : 'The automated checks passed. Two ₱150 seats plus one ₱20 fee total ₱320. The trip has four seats available.'}</p>
            </div>
            <details>
              <summary>Reproduce the fare check</summary>
              <p>Run <code>npm run dev</code> in Testigo. Request <code>/api/quote?seats=2</code> on localhost ports 4319 and 4320. Both return HTTP 200. Compare the total, then preview two seats in each booking form.</p>
            </details>
            <a className="textLink" href="/?case=testigo">Read the Testigo case study →</a>
          </div>
          <table>
            <caption>Automated checks · Keyboard review tracked separately</caption>
            <thead><tr><th>Check</th><th>Expected</th><th>Observed</th></tr></thead>
            <tbody>{results.map(r => (
              <tr key={r.name}><th scope="row">{r.name}</th><td>{r.expected}</td>
                <td className={r.pass ? 'passed' : 'failed'}><span aria-hidden="true">{r.pass ? '✓' : '×'} </span>{r.actual}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <h3>QA work samples</h3>
        <div className="samples">{artifacts.map(([name, title, description, files]) =>
          <details key={title}>
            <summary>{title} <small>{name}</small></summary>
            <p>{description}</p>
            <div className="linkRow">{files.map(([label, file]) =>
              <a key={file} download href={'/lab/' + file}>{label} ↓</a>)}</div>
          </details>)}</div>
      </div>
    </section>
  );
}
