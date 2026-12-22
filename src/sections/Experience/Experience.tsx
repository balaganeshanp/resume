import { Building2, Calendar, MapPin } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { EXPERIENCES } from '@/data/experience';
import styles from './Experience.module.scss';

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <SectionHeading
          id="experience-heading"
          index="03"
          eyebrow="Experience"
          title="Professional Experience"
          subtitle="Full-stack product engineering at Syncfusion alongside earlier software engineering and training internships."
        />

        <ol className={styles.timeline}>
          {EXPERIENCES.map((exp, index) => (
            <li key={exp.id} className={styles.item}>
              <span
                className={`${styles.marker} ${exp.isCurrent ? styles.markerCurrent : ''}`}
                aria-hidden="true"
              />

              <Reveal delay={index * 0.05} className={styles.card}>
                <header className={styles.header}>
                  <div className={styles.roleBlock}>
                    <div className={styles.companyRow}>
                      <Building2 size={16} className={styles.metaIcon} aria-hidden="true" />
                      <h3 className={styles.company}>{exp.company}</h3>
                      {exp.isCurrent ? (
                        <span className={`mono ${styles.currentBadge}`}>Current</span>
                      ) : (
                        <span className={`mono ${styles.typeBadge}`}>
                          {exp.type === 'internship' ? 'Internship' : 'Full-Time'}
                        </span>
                      )}
                    </div>
                    <p className={styles.role}>{exp.role}</p>
                  </div>

                  <div className={styles.meta}>
                    <span className={`mono ${styles.metaItem}`}>
                      <Calendar size={14} aria-hidden="true" />
                      <span>{exp.duration}</span>
                    </span>
                    <span className={styles.metaItem}>
                      <MapPin size={14} aria-hidden="true" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </header>

                {exp.summary ? <p className={styles.summary}>{exp.summary}</p> : null}

                {exp.products && exp.products.length > 0 ? (
                  <div className={styles.products}>
                    {exp.products.map((product) => (
                      <article key={product.name} className={styles.productCard}>
                        <div className={styles.productHeader}>
                          <h4 className={styles.productName}>{product.name}</h4>
                          <span className={`mono ${styles.productDuration}`}>
                            {product.duration}
                          </span>
                        </div>
                        <p className={styles.productDesc}>{product.description}</p>

                        <ul className={styles.bulletList}>
                          {product.responsibilities.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>

                        <ul
                          className={styles.techList}
                          aria-label={`${product.name} technologies`}
                        >
                          {product.technologies.map((tech) => (
                            <li key={tech} className={`mono ${styles.techTag}`}>
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                ) : null}

                {exp.highlights && exp.highlights.length > 0 ? (
                  <ul className={styles.bulletList}>
                    {exp.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}

                {exp.technologies && exp.technologies.length > 0 ? (
                  <ul className={styles.techList} aria-label={`${exp.company} technologies`}>
                    {exp.technologies.map((tech) => (
                      <li key={tech} className={`mono ${styles.techTag}`}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
