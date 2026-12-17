import { experiences } from '../data/experience';
import styles from './Experience.module.css';

const Experience = () => {


  return (
    <section id="experience" className={styles.experience}>
      <div className="container">
        <div className={styles.headerCenter}>
          <span className={styles.eyebrow}>Background</span>
          <h2 className={styles.heading}>Experience & Education</h2>
        </div>

        <div className={styles.timeline}>
          {experiences.map((item) => (
            <div key={item.id} className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineHeader}>
                  <h3 className={styles.title}>{item.title}</h3>
                  <div className={styles.dateTypeBadges}>
                    <span className={`${styles.typeBadge} ${item.type === 'education' ? styles.typeBadgeEducation : styles.typeBadgeVolunteer}`}>
                      {item.type}
                    </span>
                    <span className={styles.date}>{item.date}</span>
                  </div>
                </div>
                <h4 className={styles.organization}>{item.organization}</h4>
                <p className={styles.description}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
