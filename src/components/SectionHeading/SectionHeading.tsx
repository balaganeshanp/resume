import { Reveal } from '@/components/Reveal';
import styles from './SectionHeading.module.scss';

interface SectionHeadingProps {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ id, index, eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className={styles.header}>
      <p className={`mono ${styles.eyebrow}`}>
        <span className={styles.index}>{index}</span>
        <span className={styles.separator} aria-hidden="true">
          /
        </span>
        <span>{eyebrow}</span>
      </p>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
    </Reveal>
  );
}
