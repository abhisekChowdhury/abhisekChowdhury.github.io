import { featuredProjects, moreProjects } from '../content/projects'
import { ProjectGrid } from './ProjectGrid'
import { ProjectRow } from './ProjectRow'
import { SectionTitle } from './SectionTitle'

export function Projects() {
  return (
    // overflow-x-clip keeps the full-width color blocks from adding a sideways scrollbar.
    <section id="projects" className="section overflow-x-clip">
      <SectionTitle>Projects</SectionTitle>
      <div className="space-y-28 md:space-y-40">
        {featuredProjects.map((project, index) => (
          <ProjectRow key={project.slug} project={project} reverse={index % 2 === 1} />
        ))}
      </div>
      <ProjectGrid projects={moreProjects} />
    </section>
  )
}
