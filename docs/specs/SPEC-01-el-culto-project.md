# SPEC-01: El Culto project entry

## Release
**Merge target**: main

## Goal
Add El Culto as the next entry (05) in the Projects section, communicating what El Culto is and what Gian personally built. Extend the existing implementation; no redesign, no new dependencies.

## Verified facts (sources: local repos `../el-culto`, `../Flow`; read 2026-10-28)
- Gian is the sole committer on both repos (el-culto 194 commits, Flow 116).
- El Culto website (https://www.elculto.art): Next.js 15, React 19, TypeScript, Tailwind CSS 4, Vercel, Resend (contact form), Vercel Analytics. Vitest unit tests and Playwright e2e tests. Content in typed constants. Public routes include manifesto, chronicle, exhibition (+ per-artwork pages), contact, contribute, privacy, legal. Production-deployed.
- Flow (private repo): internal video-editing tool for El Culto. Shipped: footage upload, ffmpeg proxy generation, searchable speaker-labelled transcripts with inline correction. In progress: AI-assisted first-pass edit drafts (Anthropic SDK); editor reviews and can override every decision.
- Do NOT publish: Flow stack/tags, Flow repo URL, editor/client names, anything from Flow's docs beyond the facts above, the unlinked `/signal`, `/vault`, and `/artists` routes.

## Decisions (user-confirmed)
- Numbered **05** (portfolio-itself stays 04; current order 01–04 unchanged).
- Tags: Next.js, TypeScript, Tailwind CSS, Vercel, Resend, Vitest, Playwright (website stack only).
- Flow disclosure: shipped parts plus the AI direction, clearly labelled in progress.
- Primary link "Visit El Culto" → https://www.elculto.art; secondary links YouTube and Instagram; no GitHub button.
- "Production-deployed" subtitle and About bio ("four production-deployed applications") stay unchanged: El Culto's website is deployed, and the bio counts are not made false by this entry.
- Image: user supplies a real screenshot later. Until `public/assets/el-culto.*` exists, the card uses the existing "No preview" fallback. No invented screenshot.

## Constraints
- Projects come from `fetchFeaturedRepos` (GitHub API) + `src/data/project-meta.ts`. The El Culto repo is private, so it cannot come from the API: add a static entry without exposing the private repo URL.
- `ProjectCard` currently always renders a GitHub button; make it conditional on a URL. Add only the optional meta fields needed (button label, secondary links). Existing cards must render identically.
- External links: `target="_blank" rel="noopener noreferrer"`, descriptive accessible names, existing button classes.
- Colors: use existing tokens only (text-text-muted etc.); mobile layout unchanged.
- Do not touch unrelated sections. No new dependencies.

## Copy (final)
- Category label: Creative Technology
- Title: El Culto — Cultural Platform
- Summary: A creative project exploring curiosity, identity, art and human connection through content and cultural experiences. I built and maintain its website and am building Flow, an internal video-editing tool for the project.
- Case study paragraphs:
  1. El Culto is a collaborative creative project and cultural community built around curiosity, identity, creativity, exploration, and human connection. It brings these ideas together through content, artistic expression, exhibitions, and other cultural experiences. The creative work belongs to the people behind the project; I'm the developer on the digital side.
  2. Website (live): I built and maintain elculto.art as a Next.js 15 and TypeScript application with Tailwind CSS, hosted on Vercel. It covers the manifesto, a chronicle of episodes, an exhibition with a detail page per artwork, and a contact form delivered through Resend. Page content lives in typed constants rather than a CMS, and the site is covered by Vitest unit tests and Playwright end-to-end tests.
  3. Flow (in development): Flow is a separate internal tool for El Culto's video production; its repository is private. Footage upload, proxy generation and searchable, speaker-labelled transcripts that editors can correct are working. I'm now building AI-assisted first-pass edit drafts, where the editor reviews and can override every decision. This part is not finished.
  4. Status: the website is live and maintained. Flow is in development and is not publicly available.

## Tasks

### Task 1: Add El Culto project entry
**Type**: feature
**Files**: `src/components/ui/ProjectCard.tsx`, `src/types/project-meta.ts`, `src/types/github.ts` (if needed), `src/components/sections/Projects.tsx`, `src/data/project-meta.ts`, `src/data/featured-repos.ts` or a new static entry alongside it, `tests/unit/*` (new ProjectCard test), `tests/e2e/projects.spec.ts` (update count/expectations if needed).
**Acceptance criteria**:
- Projects 01–04 render exactly as before; El Culto renders as 05 with the copy above.
- No GitHub button for El Culto; primary "Visit El Culto" and secondary YouTube/Instagram links work with correct `rel`/`target` and accessible names.
- Case study `<details>` expands/collapses and is keyboard-operable.
- Entry survives a GitHub API outage (static entry is independent of the fetch and of `fallbackProjects`).
- No private repo URL or Flow stack detail appears anywhere in the output.
- Unit test: ProjectCard without `url` renders no GitHub link; with `url` it does. Existing tests updated, not weakened.

## Test command
`pnpm typecheck && pnpm lint && pnpm test` (plus `pnpm build`; e2e `pnpm test:e2e` if the environment allows)

## Test coverage threshold
Use the existing thresholds in `vitest.config.ts`; no change.

## Definition of done
- [ ] All tasks completed and merged to the declared merge target
- [ ] All previously passing tests still pass
- [ ] Security scan returned CLEAR or LOW only
- [ ] AGENT_LOG.md updated with all entries for this SPEC and committed
- [ ] Architecture doc updated if new patterns were introduced
