import type { ProjectMeta } from '@/types/project-meta';

// El Culto's repo is private — it cannot come from fetchFeaturedRepos (GitHub API).
// This static entry is rendered directly by Projects.tsx, independent of the fetch
// and of fallback-projects.ts, so it still shows during a GitHub outage.
// No private repo URL is referenced anywhere below.
export const elCultoProject = {
  name: 'el-culto',
  description:
    'A creative project exploring curiosity, identity, art and human connection through content and cultural experiences. I built and maintain its website and am building Flow, an internal video-editing tool for the project.',
  language: 'Creative Technology',
  stars: 0,
  title: 'El Culto — Cultural Platform',
  primaryLinkLabel: 'Visit El Culto',
  liveUrl: 'https://www.elculto.art',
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
  longDescription:
    "El Culto is a collaborative creative project and cultural community built around curiosity, identity, creativity, exploration, and human connection. It brings these ideas together through content, artistic expression, exhibitions, and other cultural experiences. The creative work belongs to the people behind the project; I'm the developer on the digital side.\n\nWebsite (live): I built and maintain elculto.art as a Next.js 15 and TypeScript application with Tailwind CSS, hosted on Vercel. It covers the manifesto, a chronicle of episodes, an exhibition with a detail page per artwork, and a contact form delivered through Resend. Page content lives in typed constants rather than a CMS, and the site is covered by Vitest unit tests and Playwright end-to-end tests.\n\nFlow (in development): Flow is a separate internal tool for El Culto's video production; its repository is private. Footage upload, proxy generation and searchable, speaker-labelled transcripts that editors can correct are working. I'm now building AI-assisted first-pass edit drafts, where the editor reviews and can override every decision. This part is not finished.\n\nStatus: the website is live and maintained. Flow is in development and is not publicly available.",
  techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Resend', 'Vitest', 'Playwright'],
} satisfies Omit<ProjectMeta, 'summary' | 'caseStudyUrl' | 'imageUrl'> & {
  name: string;
  description: string;
  language: string;
  stars: number;
};

export const projectMeta: Record<string, ProjectMeta> = {
  ShowFreak: {
    title: 'ShowFreak — Streaming Tracker',
    summary:
      'Full-stack streaming tracker with a custom genre-weighted recommendation engine, JWT refresh token rotation, and 106 automated tests — deployed on Vercel + Render + Neon.',
    longDescription:
      'Every streaming tracker I tried surfaced the same trending content regardless of what I actually watched. ShowFreak fixes that with a recommendation engine that weights genres from your rated content (5★=3pts, 4★=2pts, 3★=1pt) — the more you rate, the more accurate it gets.\n\nThe key architectural decision was local content caching: all TMDB metadata is stored in a local content_cache table on first fetch, so library queries and sorting never hit the external API. This eliminated the N+1 problem at the API boundary and made the library fast regardless of TMDB\'s response time.\n\nJWT auth uses refresh token rotation — every token refresh issues a new refresh token and invalidates the old one, so a stolen token becomes useless after one use. The full test suite covers 81 backend integration tests and 25 frontend unit tests, giving me confidence to refactor without regressions.\n\nI built ShowFreak using AI-assisted development throughout — starting with Kilo Code for architecture and scaffolding, then switching to Claude Code for debugging, refactoring, and feature delivery. This workflow cut implementation time significantly and is now how I approach every project.\n\nStack: React 18 + TypeScript · Node.js 20 + Express · PostgreSQL 16 + Prisma · TanStack Query · Vitest · Vercel + Render + Neon',
    liveUrl: 'https://showfreak.canevarigian.dev',
    imageUrl: '/assets/showfreak.jpg',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'TanStack Query', 'Vitest'],
  },
  'Trello-project': {
    title: 'Frello — Kanban Board',
    summary:
      'Full-stack Trello clone with a 15-route REST API, multi-level drag-and-drop, and a guest-to-account migration that preserves all board state — deployed on Vercel + Render.',
    longDescription:
      'I built Frello to understand how Trello actually works under the hood — not just the UI, but the data model and API that makes complex board state consistent across sessions.\n\nThe most interesting engineering challenge was guest mode. I wanted users to try the app without signing up, but losing your boards on registration would kill conversion. The solution: boards created in guest mode persist in localStorage; on account creation, the app migrates the entire board structure to the server without any visible interruption.\n\nThe REST API covers boards, lists, cards, labels, comments, priorities, due dates, and reusable templates — 15 routes total, validated with Joi. Drag-and-drop works across all entity levels: you can reorder boards, reorder lists within a board, and move cards between lists. Express 5 on the backend with Sequelize 6 ORM and PostgreSQL.\n\nStack: React 19 · React Router 7 · Node.js + Express 5 · PostgreSQL + Sequelize 6 · JWT Auth · Vite · Vercel + Render',
    liveUrl: 'https://frello.canevarigian.dev',
    imageUrl: '/assets/frello.png',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Sequelize', 'JWT', 'Vite'],
  },
  'Music-player': {
    title: 'DrumPad & Metronome',
    summary:
      'Browser-based drum sequencer with a look-ahead beat scheduler and per-key audio pools to eliminate playback artifacts under rapid input — React 19 + TypeScript + Web Audio API.',
    longDescription:
      'This started as a curiosity about the Web Audio API and became a study in browser timing constraints and performance engineering.\n\nThe first problem: rapid repeated hits on the same pad cut off the previous sound. A single HTMLAudioElement per pad can only play one instance at a time. I pre-created a pool of 3 HTMLAudioElements per key at mount, cycling round-robin so rapid inputs overlap correctly without artifacts.\n\nThe second problem: a naïve setTimeout-based metronome drifts badly under JavaScript\'s single-threaded event loop. I implemented a look-ahead scheduler — the same technique used by Tone.js — that schedules Web Audio API events 25ms ahead of playback time, decoupling the scheduler from the main thread and eliminating audible drift at any BPM.\n\nRecording captures millisecond-accurate timestamps; replay drives a setTimeout chain with a ref-based abort flag so playback can be cancelled mid-sequence. All five custom hooks (useAudioPool, useRecording, useRecordingHistory, usePlayback, useMetronome) are independently unit-tested. Full keyboard accessibility with ARIA labels and prefers-reduced-motion support.\n\nStack: React 19 · TypeScript · Vite · Web Audio API · Vitest + Testing Library · GitHub Pages',
    liveUrl: 'https://drumpad.canevarigian.dev',
    imageUrl: '/assets/music-player.png',
    techStack: ['React', 'TypeScript', 'Web Audio API', 'Vite', 'Vitest'],
  },
  'canevarigian.dev': {
    title: 'This Portfolio — canevarigian.dev',
    summary:
      'Production portfolio built with Next.js 15 App Router and React Server Components — featuring ISR, GitHub API integration, CI/CD via GitHub Actions, and 14 automated tests.',
    longDescription:
      'I built this portfolio to the same standard I\'d apply to a client project — not as a static site, but as a production Next.js application.\n\nThe architecture uses React Server Components throughout: the GitHub API fetch runs server-side with a 1-hour ISR revalidation cycle, so the project list updates automatically without a redeploy. A static fallback fires if the API is unavailable, making the site resilient to GitHub outages. The resume is hosted on Vercel Blob (never committed to the repo) and served via an environment variable.\n\nThe design system is Tailwind CSS v4 with a custom @theme inline block and shadcn/ui zinc dark tokens. Geist Sans is loaded via the geist npm package as a Next.js font variable. Animations use CSS @keyframes registered as Tailwind tokens — no animation library added.\n\nThe test suite covers 14 unit tests (Vitest + Testing Library) and a Playwright E2E suite. GitHub Actions runs typecheck, lint, and the unit suite on every push. JSON-LD structured data, a generated /sitemap.xml, and Open Graph tags handle SEO.\n\nStack: Next.js 15 · React Server Components · TypeScript · Tailwind CSS v4 · shadcn/ui · Vitest · Playwright · GitHub Actions · Vercel',
    liveUrl: 'https://canevarigian.dev',
    imageUrl: '/assets/portfolio.jpg',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Vitest', 'Playwright'],
  },
};
