import {
  Code2,
  Database,
  Layout,
  Server,
  Sparkles,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { SKILL_CATEGORIES } from '@/data/skills';
import type { SkillCategoryId } from '@/types';
import styles from './Skills.module.scss';

const CATEGORY_ICONS: Record<SkillCategoryId, LucideIcon> = {
  languages: Code2,
  backend: Server,
  frontend: Layout,
  databases: Database,
  'ai-agents': Sparkles,
  'tools-engineering': Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeading
          id="skills-heading"
          index="02"
          eyebrow="Skills"
          title="Technical Skills"
          subtitle="Languages, frameworks, databases, AI retrieval tooling, and engineering practices from professional work and hands-on training."
        />

        <div className={styles.grid}>
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id];
            return (
              <Reveal key={category.id} delay={index * 0.04} className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.iconWrap} aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h3 className={styles.categoryTitle}>{category.title}</h3>
                    <p className={styles.categorySubtitle}>{category.subtitle}</p>
                  </div>
                </div>

                <ul className={styles.skillList} aria-label={`${category.title} skills`}>
                  {category.items.map((skill) => (
                    <li key={skill.id} className={styles.skillChip}>
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
