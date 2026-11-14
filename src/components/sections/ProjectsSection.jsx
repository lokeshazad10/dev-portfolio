import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import ProjectArtwork from "../projects/ProjectArtwork";
import { PROJECTS } from "../../data/projects_data";

export default function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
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

      <div className="grid gap-5 md:grid-cols-2">
{PROJECTS.map((project, index) => (
  <article
    key={project.title}
    className={`group rounded-[1.65rem] border border-(--color-border) bg-(--color-surface-card) p-3 transition duration-500 hover:-translate-y-1 hover:border-(--color-border-accent) hover:shadow-(--shadow-card) ${
      index === 0 ? "md:col-span-2 md:grid md:grid-cols-2 md:gap-5" : ""
    }`}
  >
    <ProjectArtwork index={index} image={project.coverImage} />
    <div className="flex flex-col justify-between px-3 pb-3 pt-6 sm:px-5 sm:pb-5">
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
        <p className="mt-3 text-sm leading-6 text-(--color-text-secondary)">
          {project.description.trim()}
        </p>
      </div>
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
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} source code`}
            className="grid h-9 w-9 place-items-center rounded-full border border-(--color-border) text-(--color-text-secondary) transition hover:border-(--color-accent) hover:text-(--color-accent)"
          >
            <FaGithub className="h-4 w-4" />
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live demo`}
            className="grid h-9 w-9 place-items-center rounded-full bg-(--color-accent) text-(--color-page) transition hover:rotate-45"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  </article>
))}
      </div>
    </section>
  );
}
