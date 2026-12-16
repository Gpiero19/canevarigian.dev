export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'work' | 'education';
  highlights: string[];
  link?: { label: string; url: string };
}

export const experiences: ExperienceEntry[] = [
  {
    role: 'Co-founder and developer',
    company: 'El Culto',
    location: 'Copenhagen, Denmark',
    period: 'Jun 2026 – Present',
    type: 'work',
    highlights: [
      'I build the technical side of a platform where artists meet, collaborate and show their work',
      'I work on FLOW, a private video editing assistant for the team',
    ],
    link: { label: 'elculto.art', url: 'https://www.elculto.art' },
  },
  {
    role: 'Independent projects',
    company: '',
    location: 'Copenhagen, Denmark',
    period: 'May 2025 – Present',
    type: 'work',
    highlights: [
      'Personal projects that I built and deployed myself:',
      'SDD Multi-Agent Scaffold: six agents for Claude Code, published on GitHub',
      'ShowFreak: a streaming tracker with personal recommendations',
      'Frello: a Kanban board with a guest mode',
      'DrumPad: a browser drum pad with a metronome and session recording',
      'FridgeChef: a recipe suggestion app on the Gemini API, built with the scaffold',
    ],
    link: { label: 'Try FridgeChef', url: 'https://fridgechef.canevarigian.dev' },
  },
  {
    role: 'AI-Powered / Programmatic SEO Intern',
    company: 'Clerk.io',
    location: 'Copenhagen, Denmark',
    period: 'Jan 2026 – Mar 2026',
    type: 'work',
    highlights: [
      'Built AI-assisted content workflows using Make.com, structured datasets, and CMS integrations',
      'Designed repeatable automation pipelines combining prompt engineering with structured data',
      'Tested and refined LLM outputs iteratively to improve reliability and consistency',
    ],
  },
  {
    role: 'MSc in Software Design',
    company: 'IT University of Copenhagen (ITU)',
    location: 'Copenhagen, Denmark',
    period: 'Sep 2026 – Present',
    type: 'education',
    highlights: [
      'Two-year, English-taught master\'s (2026 – 2028) covering the full development cycle: analysis, design, development, testing, and launch',
      'Core topics: software engineering, object-oriented programming, algorithms and data structures, database design, and distributed systems',
      'Building on an engineering background with a specialisation in software development technology, business analytics, or interaction design',
    ],
  },
  {
    role: 'Python Developer Bootcamp',
    company: 'Berlin Technological Academy',
    location: 'Berlin, Germany',
    period: '2023 – 2024',
    type: 'education',
    highlights: [
      'Python, Django REST Framework, SQL, Git and GitHub.',
      'Transitioned from industrial engineering into software development',
    ],
  },
  {
    role: 'Bachelor\'s in Industrial Engineering',
    company: 'Universidad Adolfo Ibáñez',
    location: 'Chile',
    period: '2015 – 2020',
    type: 'education',
    highlights: [
      'Systems thinking, analytical problem-solving, and operational decision-making',
      'Foundation in structured reasoning that carries directly into software architecture',
    ],
  },
];
