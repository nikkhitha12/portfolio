/**
 * ─────────────────────────────────────────────────────────────
 *  ALL PORTFOLIO CONTENT LIVES IN THIS FILE.
 *  Edit the values below to update the website — no other file
 *  needs to change to add skills, projects or certifications.
 *
 *  Placeholders: any link left as an empty string ('') is HIDDEN
 *  on the live site (so recruiters never see a broken link) and
 *  shown as a dashed "add this" hint while running `npm run dev`.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Nikhitha Sudhagani',
  firstName: 'Nikhitha',
  initials: 'NS',
  tagline: 'AI/ML Graduate | Python Developer | Generative AI Enthusiast',
  location: 'Hyderabad, Telangana, India',
  status: 'Class of 2026 · Open to opportunities',
  intro:
    'I’m a 2026 B.Tech graduate in Artificial Intelligence and Machine Learning who enjoys turning ideas into working software. I build with Python, LangChain and LangGraph, and I’m growing my skills in backend development, cloud and DevOps.',
  photo: '/nikhitha.jpg',
  photoAlt: 'Portrait of Nikhitha Sudhagani',

  // ── Links ──────────────────────────────────────────────
  // TODO: add your professional email, e.g. 'nikhitha@example.com'
  email: '',
  // TODO: add your LinkedIn URL, e.g. 'https://www.linkedin.com/in/your-handle'
  linkedin: '',
  github: 'https://github.com/nikkhitha12',
  githubUsername: 'nikkhitha12',
  // TODO: put your resume at public/resume.pdf, then set this to '/resume.pdf'
  resume: '',
};

export const about = {
  paragraphs: [
    'I recently completed my B.Tech in Artificial Intelligence and Machine Learning at Malla Reddy University, Hyderabad. My coursework and projects gave me a solid base in Python, machine learning and natural language processing.',
    'Most of my recent work is in Generative AI: building applications with large language models, prompt engineering, retrieval-augmented generation (RAG), and agent-style workflows using LangChain and LangGraph. My flagship project, QueryMind, turns plain-English questions into SQL that runs against a real PostgreSQL database.',
    'Alongside AI, I enjoy backend development with Flask and SQL, and I’m building hands-on experience with cloud and DevOps tools such as AWS, Docker, Kubernetes and Jenkins. As a fresher, I’m looking for a role where I can learn from experienced engineers and contribute to real products.',
  ],
  highlights: [
    { label: 'Degree', value: 'B.Tech, AI & ML' },
    { label: 'CGPA', value: '8.79' },
    { label: 'Graduating', value: '2026' },
    { label: 'Based in', value: 'Hyderabad' },
  ],
};

// icon keys map to components in src/components/Icons.jsx
export const skillGroups = [
  { title: 'Programming Languages', icon: 'code', skills: ['Python', 'Java', 'JavaScript'] },
  { title: 'Backend Development', icon: 'server', skills: ['Flask', 'Backend Development'] },
  { title: 'Databases', icon: 'database', skills: ['SQL', 'PostgreSQL'] },
  {
    title: 'AI & Machine Learning',
    icon: 'brain',
    wide: true,
    skills: [
      'Machine Learning',
      'Natural Language Processing',
      'Large Language Models',
      'Generative AI',
      'Prompt Engineering',
      'Retrieval-Augmented Generation (RAG)',
    ],
  },
  { title: 'AI Frameworks', icon: 'layers', skills: ['LangChain', 'LangGraph', 'AI Agents (Basics)'] },
  {
    title: 'Cloud & DevOps',
    icon: 'cloud',
    wide: true,
    skills: ['AWS', 'Docker', 'Docker Compose', 'Kubernetes', 'Jenkins', 'Linux', 'CI/CD'],
  },
  { title: 'Developer Tools', icon: 'wrench', skills: ['Git', 'GitHub', 'VS Code'] },
];

export const projects = [
  {
    name: 'QueryMind – AI Text-to-SQL',
    featured: true,
    description:
      'An AI-powered Text-to-SQL application that converts natural-language questions into SQL queries. It uses schema inspection, SQL generation, validation and execution.',
    pipeline: ['Schema inspection', 'SQL generation', 'Validation', 'Execution'],
    tech: ['Python', 'LangChain', 'LangGraph', 'Gemini API', 'PostgreSQL'],
    github: 'https://github.com/nikkhitha12/QueryMind-AI-Text-to-SQL',
    demo: 'https://query-mind-ai-text-to-sql.vercel.app/',
  },
  {
    name: 'Student Management System',
    description:
      'A student management application supporting student registration and management, database integration and containerized deployment.',
    tech: ['Python', 'Flask', 'PostgreSQL', 'Docker', 'Kubernetes'],
    github: '', // TODO: add GitHub repository URL
    demo: '', // TODO: add live demo URL (optional)
  },
  {
    name: 'AI-Powered DevOps Assistant',
    description:
      'An AI-powered assistant project focused on integrating AI capabilities with DevOps workflows.',
    tech: ['Python', 'FastAPI', 'AI integration', 'DevOps concepts'],
    github: '', // TODO: add GitHub repository URL
    demo: '', // TODO: add live demo URL (optional)
  },
];

export const education = [
  {
    degree: 'B.Tech – Artificial Intelligence and Machine Learning',
    institution: 'Malla Reddy University',
    location: 'Hyderabad, Telangana',
    period: '2022 – 2026',
    score: 'CGPA: 8.79',
  },
];

/**
 * Certifications — replace the placeholder entries with your real ones.
 * Entries with `placeholder: true` are hidden on the live site.
 * If no real certifications are listed, the whole section is hidden live.
 * `link` is optional (credential / verification URL).
 */
export const certifications = [
  { placeholder: true, name: 'Certification name', issuer: 'Issuing organization', date: 'Month Year', link: '' },
  { placeholder: true, name: 'Certification name', issuer: 'Issuing organization', date: 'Month Year', link: '' },
  { placeholder: true, name: 'Certification name', issuer: 'Issuing organization', date: 'Month Year', link: '' },
];
