import { ArrowUpRight, Briefcase, ExternalLink, Lock } from 'lucide-react';
import { GitHubIcon } from '@/components/Icons';
import { ProductIllustration } from '@/components/ProductIllustration';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { PERSONAL_PROJECTS, PROFESSIONAL_PROJECTS } from '@/data/projects';
import { PROFILE } from '@/data/profile';
import styles from './Projects.module.scss';

export function Projects() {
  const githubLink = PROFILE.socials.find((s) => s.id === 'github');

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeading
          id="projects-heading"
          index="04"
          eyebrow="Projects"
          title="Selected Product Work"
          subtitle="High-level overviews of commercial products I contributed to at Syncfusion Pvt. Ltd. Presented without proprietary source code or confidential implementation details."
        />

        <div className={styles.groupHeader}>
          <span className={styles.groupBadge}>
            <Briefcase size={14} aria-hidden="true" />
            <span>Professional Product Experiences</span>
          </span>
          <span className={styles.scopeNote}>
            <Lock size={13} aria-hidden="true" />
            <span>Proprietary Syncfusion products — no public repositories or live demos</span>
          </span>
        </div>

        <div className={styles.grid}>
          {PROFESSIONAL_PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06} className={styles.card}>
              <ProductIllustration variant={project.illustrationKey} />

              <div className={styles.cardBody}>
                <div className={styles.metaRow}>
                  <span className={`mono ${styles.categoryTag}`}>{project.category}</span>
                  <span className={`mono ${styles.duration}`}>{project.duration}</span>
                </div>

                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.description}>{project.shortDescription}</p>

                <div className={styles.contributionsBlock}>
                  <p className={`mono ${styles.subLabel}`}>Key Contributions</p>
                  <ul className={styles.list}>
                    {project.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <ul className={styles.techList} aria-label={`${project.title} technology stack`}>
                  {project.technologies.map((tech) => (
                    <li key={tech} className={`mono ${styles.techTag}`}>
                      {tech}
                    </li>
                  ))}
                </ul>

                {project.company ? (
                  <div className={styles.cardFooter}>
                    <span className={styles.affiliation}>
                      Professional product work at <strong>{project.company}</strong>
                    </span>
                  </div>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>

        {PERSONAL_PROJECTS.length > 0 ? (
          <div className={styles.personalSection}>
            <h3 className={styles.personalHeading}>Independent &amp; Open-Source Projects</h3>
            <div className={styles.grid}>
              {PERSONAL_PROJECTS.map((project, index) => (
                <Reveal key={project.id} delay={index * 0.06} className={styles.card}>
                  <div className={styles.cardBody}>
                    <div className={styles.metaRow}>
                      <span className={`mono ${styles.categoryTag}`}>{project.category}</span>
                      <span className={`mono ${styles.duration}`}>{project.duration}</span>
                    </div>
                    <h4 className={styles.title}>{project.title}</h4>
                    <p className={styles.description}>{project.shortDescription}</p>
                    <ul
                      className={styles.techList}
                      aria-label={`${project.title} technology stack`}
                    >
                      {project.technologies.map((tech) => (
                        <li key={tech} className={`mono ${styles.techTag}`}>
                          {tech}
                        </li>
                      ))}
                    </ul>
                    {(project.repoUrl || project.liveUrl) ? (
                      <div className={styles.personalLinks}>
                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.projectLink}
                          >
                            <GitHubIcon size={15} />
                            <span>Source Code</span>
                          </a>
                        ) : null}
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.projectLink}
                          >
                            <ExternalLink size={15} aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ) : githubLink ? (
          <Reveal className={styles.githubStrip}>
            <div className={styles.githubCopy}>
              <GitHubIcon size={18} className={styles.githubIcon} />
              <p>
                Looking for public code? Personal repositories and experiments are hosted on my
                GitHub profile.
              </p>
            </div>
            <a
              href={githubLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.githubLink}
            >
              <span>Visit GitHub</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
