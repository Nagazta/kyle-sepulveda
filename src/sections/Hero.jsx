import { profile } from '../data/profile';
import kylePhoto from '../assets/kyle.jpg';
import styles from './Hero.module.css';

/* Brush stroke SVG — painted accent behind the name */
const BrushStroke = () => (
  <svg
    className={styles.brushStroke}
    aria-hidden="true"
    viewBox="0 0 600 60"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
  >
    <path
      d="M10,40 C60,15 140,55 230,35 C320,15 400,50 490,30 C540,20 575,38 590,32"
      stroke="#2D8C7E"
      strokeWidth="28"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M30,48 C90,28 180,52 270,38 C360,24 440,48 530,36"
      stroke="#2D8C7E"
      strokeWidth="14"
      fill="none"
      strokeLinecap="round"
      opacity="0.5"
    />
  </svg>
);

const Hero = () => {
  return (
    <section id="hero" className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>

        {/* ── Left Column ── */}
        <div className={styles.heroLeft}>

          {/* Status badge */}
          <div className={styles.statusBadge}>
            Open to opportunities
          </div>

          {/* Name with brush stroke */}
          <div className={styles.headingWrap}>
            <BrushStroke />
            <h1 className={styles.name}>
              Hi, I'm<br />Kyle Sepulveda
            </h1>
          </div>

          <h2 className={styles.role}>{profile.role}</h2>

          <p className={styles.tagline}>
            I’m a QA intern at Oltek with a background in software development.
            I test software and build personal projects, with a focus on backend systems.
          </p>

          <a href={`mailto:${profile.email}`} className={styles.emailLink}>
            {profile.email}
          </a>

          <div className={styles.buttons}>
            <a href="#projects" className={styles.buttonPrimary}>
              View Projects
            </a>
            <a href="#contact" className={styles.buttonSecondary}>
              Contact Me
            </a>
          </div>

          {/* Stats row */}
          <div className={styles.statsRow}>
            <div className={styles.stat}>
              <span className={styles.statNum}>
                15<span className={styles.statNumAccent}>+</span>
              </span>
              <span className={styles.statLabel}>Projects Built</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>
                3<span className={styles.statNumAccent}>+</span>
              </span>
              <span className={styles.statLabel}>Years Coding</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>
                6<span className={styles.statNumAccent}>+</span>
              </span>
              <span className={styles.statLabel}>Communities</span>
            </div>
          </div>
        </div>

        {/* ── Right Column — Photo ── */}
        <div className={styles.heroRight}>
          <div className={styles.avatarWrap}>
            <div className={styles.avatarBg} />
            <div className={styles.avatarCard}>
              <img
                src={kylePhoto}
                alt="Kyle Sepulveda"
                fetchPriority="high"
                decoding="async"
                className={styles.avatarPhoto}
              />
            </div>

            {/* Floating credential badge */}
            <div className={styles.credentialBadge}>
              <div className={styles.credentialIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <div className={styles.credentialTitle}>BSIT Student</div>
              <div className={styles.credentialSub}>CIT University</div>
            </div>
          </div>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <span>scroll</span>
        <div className={styles.scrollArrow} />
      </div>
    </section>
  );
};

export default Hero;
