import type { Metadata } from 'next';
import Link from 'next/link';
import { config } from '@/lib/config';
import { profile } from '@/data/profile';

const title = 'SDD Multi-Agent Scaffold: a case study | Gian Canevari';
const description =
  'Six agents for Claude Code, run one after another, with git handled by the orchestrator and four gates before merge. How it works and which MCP servers it uses.';
const url = `${config.siteUrl}/projects/sdd-multi-agent-scaffold`;
const image = {
  url: `${config.siteUrl}/og-sdd-scaffold.png`,
  width: 1200,
  height: 630,
  alt: 'SDD Multi-Agent Scaffold, a case study by Gian Canevari',
};
const repoUrl = `https://github.com/${profile.githubUsername}/SDD-Multi-Agent-Scaffold`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: [image], type: 'article' },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

const agents = [
  ['brainstorm', 'Asks questions about the work and writes a spec, which I approve before anything is built. It runs in the main conversation, because a subagent cannot ask me questions.'],
  ['architect', 'Writes the architecture document and records decisions as ADRs. It runs at project setup, and again when a structural decision changes.'],
  ['task', 'Implements one scoped task from the spec. It never runs git commands.'],
  ['test', 'Runs the test suite, including Playwright where it applies, and reports the output. It does not change code.'],
  ['security', 'Checks the changed code for hardcoded secrets, gaps in authorisation, injection and known vulnerabilities in dependencies.'],
  ['review', 'Reads the change against the task and the architecture document. It is read-only and is the last step before merge.'],
];

const gates = [
  ['Implementation', 'The files that the task agent reports must exist on disk, with evidence of the work.'],
  ['Tests', 'The test agent must report a pass, and meet the coverage threshold if the spec sets one.'],
  ['Security', 'A high-risk finding sends the task back. Lower-risk findings are passed on to the reviewer.'],
  ['Review', 'A blocking finding sends the task back. Only an approved task is merged.'],
];

const servers = [
  ['context7', 'Current documentation for libraries and frameworks.'],
  ['sequential-thinking', 'Helps the orchestrator break a problem into steps before it delegates.'],
  ['filesystem', 'Read and write access, limited to one local directory.'],
  ['git', 'Lets the orchestrator commit after each approved task.'],
];

const h2 = 'mt-14 mb-4 text-2xl font-bold tracking-tight';
const p = 'text-base leading-relaxed text-text-muted';
const list = 'mt-5 space-y-4';
const term = 'font-semibold text-text-bright';

function Items({ items, ordered }: { items: string[][]; ordered?: boolean }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag className={list}>
      {items.map(([name, text], i) => (
        <li key={name} className={p}>
          <span className={term}>
            {ordered ? `${i + 1}. ` : ''}
            {name}.
          </span>{' '}
          {text}
        </li>
      ))}
    </Tag>
  );
}

export default function ScaffoldCaseStudy() {
  return (
    <article className="mx-auto max-w-2xl px-6 pt-32 pb-24">
      <Link href="/#projects" className="text-sm text-text-muted hover:text-text-hover no-underline">
        ← Projects
      </Link>

      <p className="mt-10 font-mono text-xs font-medium uppercase tracking-widest text-accent-green">
        Case study
      </p>
      <h1 className="mt-3 mb-6 text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
        SDD Multi-Agent Scaffold
      </h1>
      <p className={p}>
        A Claude Code plugin for spec-driven development. I write down what I want as a spec, and an
        orchestrator takes each task in it through implementation, tests, a security check and a
        review before the work is merged.
      </p>
      <a
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90 no-underline"
      >
        View on GitHub ↗
      </a>

      <h2 className={h2}>Why I built it</h2>
      <p className={p}>
        When one long session plans, writes, tests and reviews the same code, it is easy for a step
        to be skipped. The scaffold gives each step to a separate agent with a narrow job, and
        writes down what each of them did.
      </p>

      <h2 className={h2}>The six agents</h2>
      <p className={p}>They run one after another, never in parallel.</p>
      <Items items={agents} ordered />

      <h2 className={h2}>Git belongs to the orchestrator</h2>
      <p className={p}>
        The orchestrator is the main Claude Code session. It creates the branch for each task,
        commits the work and merges it after approval. No subagent runs a git command. Every agent
        run is also recorded in an <code className="font-mono text-sm">AGENT_LOG.md</code> file, which
        is how a later session knows where the previous one stopped.
      </p>

      <h2 className={h2}>Four gates before merge</h2>
      <p className={p}>
        Each gate has its own retry counter. After three failures at the same gate, the task is
        marked as blocked and waits for me.
      </p>
      <Items items={gates} ordered />

      <h2 className={h2}>MCP servers</h2>
      <p className={p}>
        The scaffold uses the Model Context Protocol (MCP) to give Claude Code access to tools. Four
        servers are installed once and are available in every project:
      </p>
      <Items items={servers} />
      <p className={`${p} mt-5`}>
        Others are added per project, depending on the stack: GitHub for repository state,
        Playwright for controlling a browser, and Supabase or PostgreSQL for inspecting the
        database. The orchestrator writes the configuration after the architecture is approved.
      </p>

      <h2 className={h2}>How it is used</h2>
      <p className={p}>
        It is distributed as a Claude Code plugin, so projects install one shared version instead of
        each keeping a copy. I use it on my own projects, including this website. The source, the
        agent definitions and the orchestrator instructions are all in the{' '}
        <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="text-text-bright underline">
          public repository
        </a>
        .
      </p>

      <div className="mt-16 rounded-xl border border-stroke bg-surface p-6 sm:p-8">
        <h2 className="text-2xl font-bold tracking-tight">Get in touch</h2>
        <p className={`${p} mt-3`}>
          I am Gian Canevari, a software developer in Copenhagen and an MSc student at ITU. I am
          looking for a part-time developer job of about 15 hours per week, and I can start now.
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-11 items-center rounded-lg bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-87 no-underline"
          >
            Email me
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg border border-text-dim px-5 py-2.5 text-sm font-medium text-text-bright transition-colors hover:text-text-hover no-underline"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </article>
  );
}
