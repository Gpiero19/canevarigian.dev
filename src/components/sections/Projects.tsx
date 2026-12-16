import { fetchFeaturedRepos } from '@/lib/github';
import { profile } from '@/data/profile';
import { featuredRepos } from '@/data/featured-repos';
import { projectMeta, staticProjects } from '@/data/project-meta';
import ProjectCard from '@/components/ui/ProjectCard';

export default async function Projects() {
  const repos = await fetchFeaturedRepos(profile.githubUsername, featuredRepos);
  const projects = [
    ...staticProjects,
    ...repos.map((repo) => ({ ...repo, ...projectMeta[repo.name] })),
  ];

  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center gap-4 mb-16">
          <span className="font-mono text-xs font-medium text-accent-green tracking-widest">01.</span>
          <h2 className="text-3xl font-bold tracking-tight">Projects</h2>
          <div className="flex-1 h-px bg-stroke"></div>
          <p className="text-sm text-text-muted sm:whitespace-nowrap">Work with El Culto and personal projects.</p>
        </div>
        <div className="flex flex-col gap-20">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
