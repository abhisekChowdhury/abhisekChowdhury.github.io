import { useState } from 'react'
import type { Project } from '../content/schema'
import { ProjectCard } from './ProjectCard'

const ALL = 'All'

// Grid of the non-featured projects, with filter buttons built from the categories they use.
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [activeCategory, setActiveCategory] = useState<string>(ALL)
  const categories = [ALL, ...new Set(projects.map((project) => project.category))]
  const visible =
    activeCategory === ALL
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <div className="mx-auto mt-32 max-w-6xl px-6">
      <h3 className="text-center text-3xl font-bold text-white">More projects</h3>

      <div
        role="group"
        aria-label="Filter projects by category"
        className="mt-8 flex flex-wrap justify-center gap-3"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category)}
              className={`border-2 px-4 py-2 text-sm transition-colors ${
                isActive
                  ? 'border-accent bg-accent text-white'
                  : 'border-white/20 text-muted hover:border-accent hover:text-white'
              }`}
            >
              {category}
            </button>
          )
        })}
      </div>

      <ul aria-label="More projects" className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </ul>
    </div>
  )
}
