import { FaArrowRight, FaLock } from 'react-icons/fa6'
import type { Project } from '../content/schema'

interface ProjectLinksProps {
  project: Project
  className?: string
}

// "View on GitHub" (or a private label) plus the live demo link when there is one.
export function ProjectLinks({ project, className = '' }: ProjectLinksProps) {
  return (
    <div className={className}>
      {project.repoPrivate ? (
        <span className="inline-flex items-center gap-2 text-sm tracking-[0.2em] text-muted uppercase">
          <FaLock aria-hidden />
          Private repository
        </span>
      ) : (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-link"
        >
          View on GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-link"
        >
          {project.liveLabel ?? 'Live demo'}
          <FaArrowRight aria-hidden />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </div>
  )
}
