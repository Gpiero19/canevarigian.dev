import type { Profile } from '@/types/profile';

export const profile: Profile = {
  name: 'Gian Canevari',
  title: 'Full Stack Developer',
  tagline:
    'I am an MSc student in Software Design at ITU. I build web applications in TypeScript, React, Node.js and PostgreSQL, from the database to the deployed interface.',
  bio: 'Software developer based in Copenhagen and first-year MSc student in Software Design at ITU. I moved into software development through a Python bootcamp in Berlin, after a degree in industrial engineering. I recently completed an AI automation internship working with Make.com and Claude Code.\n\nIn my own projects I have built JWT refresh token rotation, a genre-weighted recommendation engine, and drag-and-drop with a 15-route REST API.\n\nI am looking for a part-time developer job of about 15 hours per week, as a student job or a regular part-time job, remote or on-site in Copenhagen. I can start now. I work mainly in TypeScript, and in Python with Django when the work calls for it. I speak English (C1), Spanish (native), Italian, and conversational Danish.',
  email: 'canevarigian@gmail.com',
  githubUsername: 'Gpiero19',
  linkedinUrl: 'https://www.linkedin.com/in/canevarigian/',
  resumePath: '/resume.pdf',
  siteUrl: 'https://canevarigian.dev',
  metaDescription:
    'Gian Canevari, software developer in Copenhagen and MSc student in Software Design at ITU. Looking for part-time developer work, about 15 hours per week. TypeScript, React, Node.js and PostgreSQL.',
  techStack: [
    { name: 'TypeScript', icon: 'typescript' },
    { name: 'React', icon: 'react' },
    { name: 'Next.js', icon: 'nextjs' },
    { name: 'Node.js', icon: 'nodejs' },
    { name: 'Tailwind CSS', icon: 'tailwind' },
    { name: 'Git', icon: 'git' },
  ],
  skillCategories: [
    {
      label: 'Frontend',
      skills: ['TypeScript', 'React', 'Next.js', 'React Router', 'TanStack Query', 'Tailwind CSS', 'HTML', 'CSS'],
    },
    {
      label: 'Backend',
      skills: ['Node.js', 'Express', 'Python', 'Django REST', 'REST APIs', 'JWT Auth', 'Prisma', 'Sequelize'],
    },
    {
      label: 'Database',
      skills: ['PostgreSQL', 'SQL'],
    },
    {
      label: 'AI & Automation',
      skills: ['Make.com', 'Claude Code', 'Prompt Engineering', 'AI Workflows'],
    },
    {
      label: 'Testing',
      skills: ['Vitest', 'Testing Library', 'Integration Testing'],
    },
    {
      label: 'Tools',
      skills: ['Git', 'GitHub', 'CI/CD', 'Vercel', 'Render'],
    },
  ],
};
