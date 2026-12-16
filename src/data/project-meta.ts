import type { ProjectMeta } from '@/types/project-meta';

// El Culto and FLOW have no public repo, so they cannot come from fetchFeaturedRepos.
// These static entries are rendered first by Projects.tsx and survive a GitHub outage.
// No private repo URL is referenced anywhere below.
type StaticProject = ProjectMeta & {
  name: string;
  description: string;
  language: string;
  stars: number;
};

export const staticProjects: StaticProject[] = [
  {
    name: 'el-culto',
    description:
      'A platform where artists meet, collaborate and show their work through video, pictures and written content. I am one of the founders and I build the technical side. It is hosted on Vercel and is moving to Railway. The company is not registered yet.',
    language: 'TypeScript',
    stars: 0,
    title: 'El Culto',
    primaryLinkLabel: 'Visit El Culto',
    liveUrl: 'https://www.elculto.art',
    imageUrl: '/assets/el-culto.png',
    secondaryLinks: [
      {
        label: 'YouTube',
        url: 'https://www.youtube.com/@ElCulto_Official',
        ariaLabel: 'El Culto on YouTube (opens in new tab)',
      },
      {
        label: 'Instagram',
        url: 'https://www.instagram.com/elculto_official/',
        ariaLabel: 'El Culto on Instagram (opens in new tab)',
      },
    ],
    techStack: ['TypeScript', 'Claude Code', 'Vercel'],
  },
  {
    name: 'flow',
    description:
      'At El Culto, a single video could take us up to 30 hours to edit, and we could not keep up with the content we wanted to make. We started FLOW to reduce that time and automate the patterns that repeat, while keeping our own editorial grammar and point of view. It is a private tool that transcribes videos in almost any language and suggests moments to keep, following editing grammars that we wrote ourselves.',
    language: 'TypeScript',
    stars: 0,
    title: 'FLOW',
    imageUrl: '/assets/flow-tool.png',
    techStack: ['TypeScript'],
  },
];

export const projectMeta: Record<string, ProjectMeta> = {
  'SDD-Multi-Agent-Scaffold': {
    title: 'SDD Multi-Agent Scaffold',
    summary:
      'Six agents for Claude Code (brainstorm, architect, task, test, security and review) that run one after another, with git handled by the orchestrator and four gates before merge.',
    language: 'Claude Code plugin',
    caseStudyUrl: '/projects/sdd-multi-agent-scaffold',
    imageUrl: '/assets/sdd-pipeline.png',
    techStack: ['Claude Code', 'MCP', 'Git', 'Shell'],
  },
  ShowFreak: {
    title: 'ShowFreak — Streaming Tracker',
    summary:
      'Full-stack streaming tracker with a custom genre-weighted recommendation engine, JWT refresh token rotation, and 106 automated tests — deployed on Vercel + Render + Neon.',
    longDescription:
      'Every streaming tracker I tried surfaced the same trending content regardless of what I actually watched. ShowFreak fixes that with a recommendation engine that weights genres from your rated content (5★=3pts, 4★=2pts, 3★=1pt) — the more you rate, the more accurate it gets.\n\nThe key architectural decision was local content caching: all TMDB metadata is stored in a local content_cache table on first fetch, so library queries and sorting read from that table and do not call TMDB.\n\nJWT auth uses refresh token rotation — every refresh issues a new refresh token and revokes the previous one. The full test suite covers 81 backend integration tests and 25 frontend unit tests, giving me confidence to refactor without regressions.\n\nI built ShowFreak using AI-assisted development throughout — starting with Kilo Code for architecture and scaffolding, then switching to Claude Code for debugging, refactoring, and building features. This is now how I approach my projects.\n\nStack: React 18 + TypeScript · Node.js 20 + Express · PostgreSQL 16 + Prisma · TanStack Query · Vitest · Vercel + Render + Neon',
    liveUrl: 'https://showfreak.canevarigian.dev',
    imageUrl: '/assets/showfreak.jpg',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'TanStack Query', 'Vitest'],
  },
  'Trello-project': {
    title: 'Frello — Kanban Board',
    summary:
      'Full-stack Trello clone with a 15-route REST API, multi-level drag-and-drop, and a guest-to-account migration that preserves all board state — deployed on Vercel + Render.',
    longDescription:
      'I built Frello to understand how Trello actually works under the hood — not just the UI, but the data model and API that keeps board state consistent across sessions.\n\nThe most interesting engineering challenge was guest mode. I wanted users to try the app without signing up, but I did not want people to lose their boards when they created an account. The solution: boards created in guest mode persist in localStorage; on account creation, the app migrates the entire board structure to the server without any visible interruption.\n\nThe REST API covers boards, lists, cards, labels, comments, priorities, due dates, and reusable templates — 15 routes total, validated with Joi. Drag-and-drop works across all entity levels: you can reorder boards, reorder lists within a board, and move cards between lists. Express 5 on the backend with Sequelize 6 ORM and PostgreSQL.\n\nStack: React 19 · React Router 7 · Node.js + Express 5 · PostgreSQL + Sequelize 6 · JWT Auth · Vite · Vercel + Render',
    liveUrl: 'https://frello.canevarigian.dev',
    imageUrl: '/assets/frello-16x9.png',
    techStack: ['React', 'JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'Sequelize', 'JWT', 'Vite'],
  },
  'Music-player': {
    title: 'DrumPad & Metronome',
    summary:
      'Browser-based drum pad with keyboard input, a metronome and session recording. Each key has a small pool of audio elements, so fast repeated hits can overlap. React 19 + TypeScript.',
    longDescription:
      'This started as curiosity about how audio behaves in the browser.\n\nThe first problem: rapid hits on the same pad cut off the previous sound, because a single HTMLAudioElement plays one instance at a time. I create a pool of 3 HTMLAudioElements per key and cycle through them, so repeated hits can overlap.\n\nThe metronome plays a short sample on a setInterval timer, from 40 to 240 BPM. It is a simple approach, and a timer like this is not precise when the browser is busy.\n\nRecording stores the time of each hit, and playback repeats them with setTimeout and can be cancelled mid-sequence.\n\nStack: React 19 · TypeScript · Vite · HTML audio · Vitest + Testing Library · GitHub Pages',
    liveUrl: 'https://drumpad.canevarigian.dev',
    imageUrl: '/assets/drumpad.png',
    techStack: ['React', 'TypeScript', 'HTML audio', 'Vite', 'Vitest'],
  },
};
