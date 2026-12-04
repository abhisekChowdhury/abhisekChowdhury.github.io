import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { featuredProjects, moreProjects, projects, rawProjects } from '../../src/content/projects'
import {
  educationSchema,
  experienceSchema,
  GITHUB_PROFILE,
  projectSchema,
  recommendationSchema,
} from '../../src/content/schema'
import { site } from '../../src/content/site'
import { skills } from '../../src/content/skills'
import { education, educationEntries } from '../../src/content/education'
import { experience, experienceEntries } from '../../src/content/experience'
import { recommendations } from '../../src/content/recommendations'

describe('projects content', () => {
  it.each(rawProjects.map((project) => [project.slug, project] as const))(
    '%s matches the project schema',
    (_slug, project) => {
      const result = projectSchema.safeParse(project)
      expect(result.success, JSON.stringify(result.error?.issues)).toBe(true)
    },
  )

  it('has a unique slug for every project', () => {
    const slugs = projects.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('features exactly 4 projects and puts the rest in the grid', () => {
    expect(featuredProjects).toHaveLength(4)
    expect(moreProjects).toHaveLength(projects.length - 4)
  })

  it('links every project to a repo on the GitHub profile', () => {
    for (const project of projects) {
      expect(project.repoUrl.startsWith(`${GITHUB_PROFILE}/`), project.slug).toBe(true)
    }
  })

  it('has a screenshot file in public/ for every project', () => {
    for (const project of projects) {
      const file = join(process.cwd(), 'public', project.screenshot)
      expect(existsSync(file), `${project.slug}: missing ${project.screenshot}`).toBe(true)
    }
  })

  it('gives every live demo a secure https link', () => {
    for (const project of projects.filter((p) => p.liveUrl)) {
      expect(project.liveUrl).toMatch(/^https:\/\//)
    }
  })
})

describe('site content', () => {
  it('has GitHub and LinkedIn links', () => {
    expect(site.links.github).toBe(GITHUB_PROFILE)
    expect(site.links.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\/in\//)
  })

  it('has a bio', () => {
    expect(site.bio.length).toBeGreaterThan(0)
  })
})

describe('experience content', () => {
  it('matches the experience schema', () => {
    for (const entry of experience) {
      const result = experienceSchema.safeParse(entry)
      expect(result.success, JSON.stringify(result.error?.issues)).toBe(true)
    }
  })

  it('has a file in public/ for every logo and media image', () => {
    for (const entry of experienceEntries) {
      const images = [entry.logo, ...entry.media.map((item) => item.image)]
      for (const image of images) {
        const file = join(process.cwd(), 'public', image)
        expect(existsSync(file), `${entry.company}: missing ${image}`).toBe(true)
      }
    }
  })
})

describe('education content', () => {
  it('matches the education schema', () => {
    for (const entry of education) {
      const result = educationSchema.safeParse(entry)
      expect(result.success, JSON.stringify(result.error?.issues)).toBe(true)
    }
  })

  it('has a file in public/ for every logo and media image', () => {
    for (const entry of educationEntries) {
      const images = [entry.logo, ...entry.media.map((item) => item.image)].filter(
        (image) => image !== undefined,
      )
      for (const image of images) {
        const file = join(process.cwd(), 'public', image)
        expect(existsSync(file), `${entry.school}: missing ${image}`).toBe(true)
      }
    }
  })

  it('gives every school without a logo some initials to show instead', () => {
    for (const entry of educationEntries.filter((e) => !e.logo)) {
      expect(entry.initials, entry.school).toBeTruthy()
    }
  })
})

describe('recommendation content', () => {
  it('matches the recommendation schema', () => {
    for (const entry of recommendations) {
      const result = recommendationSchema.safeParse(entry)
      expect(result.success, JSON.stringify(result.error?.issues)).toBe(true)
    }
  })
})

describe('skills content', () => {
  it('has unique skill names', () => {
    const names = skills.map((skill) => skill.name)
    expect(new Set(names).size).toBe(names.length)
  })
})
