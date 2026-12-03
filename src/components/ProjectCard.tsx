import type { Project } from '../content/schema'
import { ProjectLinks } from './ProjectLinks'

// Compact card for the "More projects" grid.
export function ProjectCard({ project }: { project: Project }) {
  const titleId = `card-${project.slug}-title`

  return (
    <li>
      <article
        aria-labelledby={titleId}
        className="flex h-full flex-col overflow-hidden border border-white/10 bg-surface transition-colors hover:border-accent/60"
      >
        <img
          src={project.screenshot}
          alt={`${project.title} screenshot`}
          loading="lazy"
          width={1200}
          height={750}
          className="aspect-[16/10] w-full object-cover"
        />
        <div className="flex flex-1 flex-col p-6">
          <p className="text-xs tracking-widest text-accent uppercase">{project.category}</p>
          <h4 id={titleId} className="mt-2 text-xl font-bold text-white">
            {project.title}
          </h4>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
          <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
          <ProjectLinks project={project} className="mt-6 flex flex-wrap items-center gap-4" />
        </div>
      </article>
    </li>
  )
}
