import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import ProjectArtwork from "../projects/ProjectArtwork";
import { PROJECTS } from "../../data/projects_data";

export default function ProjectsSection({ page }) {
  const isProjectsPage = page === "projects";
  const projects = isProjectsPage
    ? PROJECTS
    : PROJECTS.filter((project) => project.featured);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24 sm:px-6 sm:py-32">
      <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 sm:flex-row sm:items-end">
<div>
  <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-(--color-accent)">
    <span>02</span>
    <span className="h-px w-8 bg-(--color-border-strong)" />A few things
    I made
  </p>
  <h2 className="font-display text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
    Selected work
    <span className="text-(--color-accent)">.</span>
  </h2>
</div>
<p className="max-w-sm text-sm leading-6 text-(--color-text-secondary)">
  A collection of experiments and products built to make the web more
  useful, more delightful, and a little less ordinary.
</p>
      </div>

      <div
        className={
          isProjectsPage
            ? "columns-1 gap-5 md:columns-2"
            : "grid items-start gap-5 md:grid-cols-2"
        }
      >
        {projects.map((project, index) => (
          <article
            key={project.title}
            className={`group rounded-[1.65rem] border border-(--color-border) bg-(--color-surface-card) p-3 transition duration-500 hover:-translate-y-1 hover:border-(--color-border-accent) hover:shadow-(--shadow-card) ${
              isProjectsPage
                ? "mb-5 w-full break-inside-avoid"
                : index === 0 && project.coverImage
                ? "md:col-span-2 md:grid md:grid-cols-2 md:gap-5"
                : ""
            }`}
          >
            {project.coverImage && (
              <ProjectArtwork
                index={index}
                image={project.coverImage}
                total={projects.length}
              />
            )}
            <div
              className={`px-3 pb-3 sm:px-5 sm:pb-5 ${
                project.coverImage ? "pt-6" : "pt-3"
              }`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.17em] text-(--color-text-accent)">
                    {project.category}
                  </span>
                  <span className="font-mono text-[10px] text-(--color-text-muted)">
                    Case 0{index + 1}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-(--color-text-accent) sm:text-3xl">
                  {project.title}
                </h3>
                {project.period && (
                  <p className="mt-1 text-xs text-(--color-text-muted)">
                    {project.period}
                  </p>
                )}
                <p className="mt-3 text-sm leading-6 text-(--color-text-secondary)">
                  {project.description.trim()}
                </p>
              </div>
              {(project.tech.length > 0 ||
                project.githubUrl ||
                project.liveUrl) && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-(--color-border) pt-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-(--color-border) bg-(--color-surface-tech) px-2.5 py-1 font-mono text-[9px] text-(--color-text-secondary)"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} source code`}
                        className="grid h-9 w-9 place-items-center rounded-full border border-(--color-border) text-(--color-text-secondary) transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-(--color-accent) hover:text-(--color-accent) hover:shadow-(--shadow-card) active:scale-95"
                      >
                        <FaGithub className="h-4 w-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} ${
                          project.liveLinkLabel ?? "live demo"
                        }`}
                        className="grid h-9 w-9 place-items-center rounded-full bg-(--color-accent) text-(--color-page) transition-all duration-300 hover:-translate-y-0.5 hover:rotate-45 hover:scale-110 hover:shadow-(--shadow-accent) active:scale-95"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
