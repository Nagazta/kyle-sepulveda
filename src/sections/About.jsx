import styles from './About.module.css';

const About = () => {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={styles.headerCenter}>
          <span className={styles.eyebrow}>About Me</span>
          <h2 className={styles.heading}>The Story So Far</h2>
        </div>

        <div className={styles.content}>
          <div className={styles.text}>
            <p>
              I started programming out of a gamer's curiosity about computers and tech.
              Over time, that interest grew into building side projects that sharpen my skills.
              I enjoy experimenting with ideas, learning by doing, and solving practical problems.
            </p>
            <p>
              I'm currently a QA intern at Oltek, gaining practical experience in software quality assurance. Outside my internship, I build software projects and explore backend development, AI, and other technologies. My programming background helps me understand applications from both a developer's and a tester's perspective.
            </p>
          </div>

          <div className={styles.highlights}>
            <div className={styles.highlightCard}>
              <h3>Quality & Development</h3>
              <p>Testing software while building APIs and backend systems through personal and academic projects</p>
            </div>
            <div className={styles.highlightCard}>
              <h3>Always Learning</h3>
              <p>Exploring AI, Web3, and blockchain while sharpening core development skills</p>
            </div>
            <div className={styles.highlightCard}>
              <h3>Community</h3>
              <p>Active in tech communities through volunteering and event support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
