import { fetchFeaturedRepos } from '@/lib/github';
import { profile } from '@/data/profile';
import { featuredRepos } from '@/data/featured-repos';
import { projectMeta, elCultoProject } from '@/data/project-meta';
import ProjectCard from '@/components/ui/ProjectCard';

export default async function Projects() {
  const repos = await fetchFeaturedRepos(profile.githubUsername, featuredRepos);
  // El Culto's repo is private, so it can't come from the GitHub fetch above.
  // Appended as a static card, independent of fetchFeaturedRepos and fallback-projects.ts,
  // so it still renders during a GitHub API outage.
  const elCultoIndex = repos.length;

  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center gap-4 mb-16">
          <span className="font-mono text-xs font-medium text-accent-green tracking-widest">01.</span>
          <h2 className="text-3xl font-bold tracking-tight">Projects</h2>
          <div className="flex-1 h-px bg-stroke"></div>
          <p className="text-sm text-text-muted sm:whitespace-nowrap">Production-deployed. Click any project to see the case study.</p>
        </div>
        <div className="flex flex-col gap-20">
          {repos.map((repo, index) => (
            <ProjectCard
              key={repo.name}
              {...repo}
              {...projectMeta[repo.name]}
              index={index}
            />
          ))}
          <ProjectCard {...elCultoProject} index={elCultoIndex} />
        </div>
      </div>
    </section>
  );
}
