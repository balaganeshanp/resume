import type { ProfileData } from '@/types';

export const RESUME_URL = `${import.meta.env.BASE_URL}resume.pdf`;
export const RESUME_DOWNLOAD_NAME = 'Balaganeshan-P-Resume.pdf';

export const PROFILE: ProfileData = {
  name: 'Balaganeshan P',
  initials: 'BP',
  title: 'Full Stack Software Developer | .NET | React | Angular | AI Applications',
  experienceLabel: '~3 years experience',
  location: 'Chennai, Tamil Nadu, India',
  email: 'rambala1102@gmail.com',
  website: 'https://balaganeshanp.github.io',
  heroIntro:
    'I build scalable full-stack applications and AI-powered solutions using .NET, React, Angular, TypeScript, and PostgreSQL. My experience includes real-time customer support platforms, AI agents, RAG pipelines, vector search, and tool integrations.',
  heroSupporting:
    'Currently contributing as a Software Developer at Syncfusion Pvt. Ltd., building production web interfaces, backend APIs, data layers, and AI assistant workflows.',
  summaryParagraphs: [
    'I am a Full Stack Software Developer with approximately 3 years of experience building product-based web applications at Syncfusion Pvt. Ltd. My day-to-day work spans backend API development with .NET Core and C#, modern frontend interfaces using React and Angular, and relational and vector data modeling in PostgreSQL.',
    'Earlier in my career, I contributed to real-time customer support tooling on BoldChat, working across customer chat interfaces, agent portal workflows, WebSocket communication, and backend APIs. More recently, I have been focused on BoldAgent — an AI assistant platform involving Retrieval-Augmented Generation (RAG), embeddings, pgvector-based semantic search, function/tool calling, AI agent workflows, and Model Context Protocol (MCP) integrations.',
    'I enjoy turning complex product requirements into clean, maintainable, and practical software that performs reliably for real users.',
  ],
  engineeringFocus: [
    {
      title: 'Full-Stack Web Applications',
      description:
        'Delivering end-to-end features across React, Angular, TypeScript, and ASP.NET Core with consistent engineering standards.',
    },
    {
      title: 'Backend APIs & Databases',
      description:
        'Designing REST APIs, LINQ queries, and data-access layers using .NET Core, C#, Entity Framework Core, and PostgreSQL.',
    },
    {
      title: 'Real-Time Communication',
      description:
        'Building interactive customer chat and agent support experiences powered by WebSockets and event-driven flows.',
    },
    {
      title: 'AI Agents & Retrieval',
      description:
        'Implementing RAG pipelines, embeddings, pgvector search, tool/function calling, and MCP integrations for assistant workflows.',
    },
  ],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/balaganeshanp',
      value: 'github.com/balaganeshanp',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/balaganeshanp',
      value: 'linkedin.com/in/balaganeshanp',
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:rambala1102@gmail.com',
      value: 'rambala1102@gmail.com',
      external: false,
    },
  ],
  navItems: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
};

export const SECTION_IDS = PROFILE.navItems.map((item) => item.id);
