export type Theme = 'dark' | 'light';

export type SkillCategoryId =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'ai-agents'
  | 'tools-engineering';

export type SkillContext = 'professional' | 'internship' | 'training' | 'engineering';

export interface NavItem {
  id: string;
  label: string;
  href: `#${string}`;
}

export interface SocialLinkItem {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  href: string;
  value: string;
  external: boolean;
}

export interface ProfileData {
  name: string;
  initials: string;
  title: string;
  experienceLabel: string;
  location: string;
  email: string;
  website: string;
  heroIntro: string;
  heroSupporting: string;
  summaryParagraphs: string[];
  engineeringFocus: { title: string; description: string }[];
  socials: SocialLinkItem[];
  navItems: NavItem[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategoryId;
  context: SkillContext;
  iconKey: string;
  description?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProductContribution {
  name: string;
  duration: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  isCurrent: boolean;
  type: 'full-time' | 'internship';
  summary?: string;
  highlights?: string[];
  products?: ProductContribution[];
  technologies?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  projectType: 'professional-product' | 'personal';
  company?: string;
  duration: string;
  shortDescription: string;
  responsibilities: string[];
  technologies: string[];
  illustrationKey: 'boldchat' | 'boldagent';
  repoUrl?: string;
  liveUrl?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  department: string;
  duration: string;
  cgpa: string;
  classification: string;
  location: string;
  activities: { role: string; group: string }[];
}

export interface AwardItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
}
