import type { ProjectItem } from '@/types';

/**
 * Portfolio projects separated by `projectType` so independent personal
 * open-source projects can be added later without changing UI components.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'boldagent',
    title: 'BoldAgent',
    category: 'AI Assistant Platform',
    projectType: 'professional-product',
    company: 'Syncfusion Pvt. Ltd.',
    duration: 'August 2025 – Present',
    shortDescription:
      'AI assistant platform enabling customized organizational assistants and customer-facing help experiences with RAG-based knowledge retrieval and agent workflows.',
    responsibilities: [
      'AI chat interface built with React and TypeScript.',
      'Backend APIs and PostgreSQL data-layer integration with .NET Core.',
      'RAG-based knowledge retrieval with embeddings and pgvector search.',
      'Function/tool calling and AI agent workflows.',
      'Model Context Protocol (MCP) integration for extending agent capabilities.',
    ],
    technologies: [
      'React',
      'TypeScript',
      '.NET Core',
      'PostgreSQL',
      'pgvector',
      'Entity Framework Core',
      'RAG',
      'Embeddings',
      'Vector Search',
      'Function/Tool Calling',
      'AI Agents',
      'MCP',
    ],
    illustrationKey: 'boldagent',
  },
  {
    id: 'boldchat',
    title: 'BoldChat',
    category: 'Real-Time Customer Support Platform',
    projectType: 'professional-product',
    company: 'Syncfusion Pvt. Ltd.',
    duration: 'October 2023 – August 2025',
    shortDescription:
      'Real-time customer support product enabling organizations to handle live conversations across a customer chat interface and an internal agent portal.',
    responsibilities: [
      'Customer chat interface and agent portal functionality.',
      'Real-time bidirectional messaging using WebSockets.',
      'Backend REST APIs and PostgreSQL database integration.',
      'Feature enhancements, debugging, and ongoing maintenance.',
    ],
    technologies: [
      'Angular',
      'TypeScript',
      'WebSockets',
      'HTML',
      'SCSS',
      '.NET Core',
      'C#',
      'PostgreSQL',
      'Entity Framework Core',
    ],
    illustrationKey: 'boldchat',
  },
];

export const PROFESSIONAL_PROJECTS = PROJECTS.filter(
  (project) => project.projectType === 'professional-product',
);

export const PERSONAL_PROJECTS = PROJECTS.filter((project) => project.projectType === 'personal');
