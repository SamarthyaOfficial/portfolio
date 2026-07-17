import type { Project } from "@/data/content";
import { ExternalIcon, GitHubIcon } from "./icons";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`group flex h-full flex-col rounded-xl border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl hover:shadow-accent/5 ${
        project.placeholder ? "border-dashed border-border" : "border-border"
      }`}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-xl font-semibold tracking-tight text-fg transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        {project.placeholder && (
          <span className="shrink-0 rounded-md border border-border px-2 py-0.5 text-xs font-medium text-muted">
            Template
          </span>
        )}
      </div>

      <p className="text-sm font-medium text-fg/90">{project.pitch}</p>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-4 border-t border-border pt-4">
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
          >
            <ExternalIcon />
            Live demo
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
          >
            <GitHubIcon width={16} height={16} />
            Code
          </a>
        )}
      </div>
    </article>
  );
}
