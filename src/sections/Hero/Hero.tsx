import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Globe,
  Mail,
  MapPin,
  Briefcase,
  Layers,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/Icons';
import { PROFILE, RESUME_DOWNLOAD_NAME, RESUME_URL } from '@/data/profile';
import styles from './Hero.module.scss';

const SNAPSHOT_ROWS = [
  {
    icon: Briefcase,
    label: 'Current Role',
    value: 'Software Developer · Syncfusion Pvt. Ltd.',
  },
  {
    icon: Layers,
    label: 'Experience',
    value: 'Approximately 3 years · Full-Stack',
  },
  {
    icon: Sparkles,
    label: 'Current Focus',
    value: 'AI Agents, RAG, pgvector & MCP',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Chennai, Tamil Nadu, India',
  },
];

const CORE_STACK = ['C#', '.NET Core', 'React', 'Angular', 'TypeScript', 'PostgreSQL', 'pgvector'];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const githubLink = PROFILE.socials.find((s) => s.id === 'github');
  const linkedinLink = PROFILE.socials.find((s) => s.id === 'linkedin');

  const motionProps = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.backdropGrid} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <motion.p className={`mono ${styles.statusLine}`} {...motionProps(0)}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>Software Developer · Chennai, India</span>
          </motion.p>

          <motion.h1 id="hero-heading" className={styles.name} {...motionProps(0.05)}>
            {PROFILE.name}
          </motion.h1>

          <motion.p className={styles.role} {...motionProps(0.1)}>
            {PROFILE.title}
          </motion.p>

          <motion.p className={styles.intro} {...motionProps(0.15)}>
            {PROFILE.heroIntro}
          </motion.p>

          <motion.div className={styles.actions} {...motionProps(0.2)}>
            <a href="#projects" className={styles.primaryBtn}>
              <span>View Projects</span>
              <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a
              href={RESUME_URL}
              download={RESUME_DOWNLOAD_NAME}
              className={styles.secondaryBtn}
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
            <a href="#contact" className={styles.ghostBtn}>
              <Mail size={16} aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          <motion.div
            className={styles.socials}
            aria-label="Profile links"
            {...motionProps(0.25)}
          >
            {githubLink ? (
              <a
                href={githubLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <GitHubIcon size={16} />
                <span>GitHub</span>
              </a>
            ) : null}
            {linkedinLink ? (
              <a
                href={linkedinLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <LinkedInIcon size={16} />
                <span>LinkedIn</span>
              </a>
            ) : null}
            <a
              href={PROFILE.website}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <Globe size={16} aria-hidden="true" />
              <span>balaganeshanp.github.io</span>
            </a>
          </motion.div>
        </div>

        <motion.aside
          className={styles.snapshotCard}
          aria-label="Developer overview"
          {...motionProps(0.18)}
        >
          <div className={styles.cardHeader}>
            <span className={`mono ${styles.cardEyebrow}`}>Profile Snapshot</span>
            <span className={`mono ${styles.cardBadge}`}>2023 – Present</span>
          </div>

          <dl className={styles.snapshotList}>
            {SNAPSHOT_ROWS.map(({ icon: Icon, label, value }) => (
              <div key={label} className={styles.snapshotRow}>
                <span className={styles.rowIcon} aria-hidden="true">
                  <Icon size={16} />
                </span>
                <div>
                  <dt className={styles.rowLabel}>{label}</dt>
                  <dd className={styles.rowValue}>{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className={styles.stackBlock}>
            <p className={`mono ${styles.stackLabel}`}>Core Stack</p>
            <ul className={styles.stackChips} aria-label="Core technologies">
              {CORE_STACK.map((tech) => (
                <li key={tech} className={`mono ${styles.chip}`}>
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
