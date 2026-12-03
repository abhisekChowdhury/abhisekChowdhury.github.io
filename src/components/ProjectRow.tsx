import { motion } from 'motion/react'
import type { Project } from '../content/schema'
import { ProjectLinks } from './ProjectLinks'

interface ProjectRowProps {
  project: Project
  // Puts the screenshot on the right instead of the left.
  reverse?: boolean
}

// A large full-width row: screenshot on a blue-violet block on one side, text on the other.
export function ProjectRow({ project, reverse = false }: ProjectRowProps) {
  const titleId = `project-${project.slug}-title`

  return (
    <motion.article
      aria-labelledby={titleId}
      data-testid="project-row"
      className={`flex flex-col gap-10 md:items-center ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6 }}
    >
      {/* The block runs to the screen edge and sticks out past the screenshot on the inner side. */}
      <div className="relative w-full pt-10 md:w-[62%] md:pt-16">
        <div aria-hidden className="absolute inset-x-0 top-0 h-[82%] bg-violet" />
        <img
          src={project.screenshot}
          alt={`${project.title} screenshot`}
          loading="lazy"
          width={1200}
          height={750}
          className={`relative block w-[86%] shadow-2xl shadow-black/50 ${reverse ? 'ml-auto' : ''}`}
        />
      </div>

      <div className="px-6 md:w-[38%] md:px-12">
        <h3 id={titleId} className="text-3xl leading-tight font-bold text-white md:text-4xl">
          {project.title}
        </h3>
        <p className="mt-5 text-lg text-neutral-200">{project.description}</p>
        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>
        <ProjectLinks project={project} className="mt-8 flex flex-col items-start gap-6" />
      </div>
    </motion.article>
  )
}
