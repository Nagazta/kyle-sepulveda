import { skills } from '../data/skills';
import styles from './Skills.module.css';

const Skills = () => {
  return (
    <section id="skills" className={styles.skills}>
      <div className="container">
        <div className={styles.headerCenter}>
          <span className={styles.eyebrow}>Toolkit</span>
          <h2 className={styles.heading}>Skills & Technologies</h2>
        </div>

        <div className={styles.skillsGrid}>
          <div className={styles.category}>
            <h3 className={styles.categoryTitle}>// frontend</h3>
            <div className={styles.skillList}>
              {skills.frontend.map((skill) => (
                <span key={skill} className={styles.skillBadge}>{skill}</span>
              ))}
            </div>
          </div>

          <div className={styles.category}>
            <h3 className={styles.categoryTitle}>// backend</h3>
            <div className={styles.skillList}>
              {skills.backend.map((skill) => (
                <span key={skill} className={styles.skillBadge}>{skill}</span>
              ))}
            </div>
          </div>

          <div className={styles.category}>
            <h3 className={styles.categoryTitle}>// qa & tools</h3>
            <div className={styles.skillList}>
              {[...skills.qa, ...skills.tools].map((skill) => (
                <span key={skill} className={styles.skillBadge}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
