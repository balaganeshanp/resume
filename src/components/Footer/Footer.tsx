import { ArrowUp } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/Icons';
import { PROFILE } from '@/data/profile';
import styles from './Footer.module.scss';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const githubLink = PROFILE.socials.find((social) => social.id === 'github');
  const linkedinLink = PROFILE.socials.find((social) => social.id === 'linkedin');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.identity}>
          <p className={styles.name}>{PROFILE.name}</p>
          <p className={styles.role}>Full Stack Software Developer</p>
        </div>

        <div className={styles.links} aria-label="Footer social links">
          {githubLink ? (
            <a
              href={githubLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconLink}
              aria-label="GitHub profile"
            >
              <GitHubIcon size={17} />
              <span>GitHub</span>
            </a>
          ) : null}
          {linkedinLink ? (
            <a
              href={linkedinLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconLink}
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={17} />
              <span>LinkedIn</span>
            </a>
          ) : null}
          <button
            type="button"
            className={styles.topButton}
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={16} aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>

        <p className={styles.copyright}>
          © {currentYear} {PROFILE.name}. Built with React, TypeScript, Vite &amp; SCSS.
        </p>
      </div>
    </footer>
  );
}
