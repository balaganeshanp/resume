import { Database, Layout, Radio, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { PROFILE } from '@/data/profile';
import styles from './About.module.scss';

const FOCUS_ICONS = [Layout, Database, Radio, Sparkles];

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeading
          id="about-heading"
          index="01"
          eyebrow="About"
          title="Building practical full-stack and AI-powered software"
          subtitle="Focused on reliable backend APIs, thoughtful frontend interfaces, and grounded retrieval workflows."
        />

        <div className={styles.grid}>
          <Reveal className={styles.narrative}>
            {PROFILE.summaryParagraphs.map((paragraph, index) => (
              <p key={index} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div className={styles.focusGrid}>
            {PROFILE.engineeringFocus.map((item, index) => {
              const Icon = FOCUS_ICONS[index % FOCUS_ICONS.length];
              return (
                <Reveal key={item.title} delay={index * 0.05} className={styles.focusCard}>
                  <span className={styles.iconWrap} aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
