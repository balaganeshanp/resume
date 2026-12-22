import { Award, Calendar, GraduationCap, MapPin, Users } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { AWARDS, EDUCATION } from '@/data/education';
import styles from './Education.module.scss';

export function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeading
          id="education-heading"
          index="05"
          eyebrow="Education & Recognition"
          title="Education & Achievement"
          subtitle="Academic background in Computer Science and Engineering along with professional recognition at Syncfusion."
        />

        <div className={styles.grid}>
          <Reveal className={styles.educationCard}>
            <div className={styles.cardTop}>
              <span className={styles.iconWrap} aria-hidden="true">
                <GraduationCap size={20} />
              </span>
              <span className={`mono ${styles.period}`}>
                <Calendar size={13} aria-hidden="true" />
                <span>{EDUCATION.duration}</span>
              </span>
            </div>

            <div className={styles.eduBody}>
              <h3 className={styles.institution}>{EDUCATION.institution}</h3>
              <p className={styles.degree}>
                {EDUCATION.degree} – {EDUCATION.department}
              </p>
              <p className={styles.location}>
                <MapPin size={14} aria-hidden="true" />
                <span>{EDUCATION.location}</span>
              </p>
            </div>

            <div className={styles.metrics}>
              <div className={styles.metric}>
                <span className={styles.metricLabel}>CGPA</span>
                <span className={`mono ${styles.metricValue}`}>{EDUCATION.cgpa}</span>
              </div>
              <div className={styles.metric}>
                <span className={styles.metricLabel}>Standing</span>
                <span className={styles.metricValue}>{EDUCATION.classification}</span>
              </div>
            </div>

            <div className={styles.activitiesBlock}>
              <p className={`mono ${styles.subLabel}`}>
                <Users size={13} aria-hidden="true" />
                <span>Activities &amp; Leadership</span>
              </p>
              <ul className={styles.activitiesList}>
                {EDUCATION.activities.map((activity) => (
                  <li key={`${activity.group}-${activity.role}`} className={styles.activityItem}>
                    <strong>{activity.group}</strong>
                    <span>{activity.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className={styles.awardsColumn}>
            {AWARDS.map((award, index) => (
              <Reveal key={award.id} delay={0.08 + index * 0.05} className={styles.awardCard}>
                <div className={styles.cardTop}>
                  <span className={`${styles.iconWrap} ${styles.awardIcon}`} aria-hidden="true">
                    <Award size={20} />
                  </span>
                  <span className={`mono ${styles.awardBadge}`}>Achievement</span>
                </div>

                <div className={styles.awardBody}>
                  <h3 className={styles.awardTitle}>{award.title}</h3>
                  <p className={`mono ${styles.awardPeriod}`}>{award.period}</p>
                  <p className={styles.awardDesc}>{award.description}</p>
                </div>

                <p className={styles.awardOrg}>{award.organization}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
