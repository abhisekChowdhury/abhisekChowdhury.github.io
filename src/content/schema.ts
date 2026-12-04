import { z } from 'zod'

export const GITHUB_PROFILE = 'https://github.com/abhisekChowdhury'

export const categories = [
  'AI Engineering',
  'Full-Stack and Mobile',
  'Data and Machine Learning',
  'Game Development',
] as const

export type Category = (typeof categories)[number]

export const projectSchema = z.object({
  // Used for keys and test ids. Lowercase letters, numbers and dashes only.
  slug: z.string().regex(/^[a-z0-9-]+$/, 'Use lowercase letters, numbers and dashes'),
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.enum(categories),
  tech: z.array(z.string().min(1)).min(1),
  // Every project must point to a repo on Abhisek's GitHub account.
  repoUrl: z.string().startsWith(`${GITHUB_PROFILE}/`),
  // Private repos show a "Private repository" label instead of a GitHub link.
  repoPrivate: z.boolean().default(false),
  liveUrl: z.string().startsWith('https://').optional(),
  liveLabel: z.string().min(1).optional(),
  // Path inside /public, for example /screenshots/my-project.png
  screenshot: z.string().regex(/^\/screenshots\/[a-z0-9-]+\.(svg|png|jpe?g|webp)$/),
  // Featured projects get the large alternating rows. The rest go in the grid.
  featured: z.boolean().default(false),
})

export type ProjectInput = z.input<typeof projectSchema>
export type Project = z.output<typeof projectSchema>

// A linked post or article with a thumbnail, shown under a work or education entry.
export const mediaItemSchema = z.object({
  title: z.string().min(1),
  url: z.string().startsWith('https://'),
  // Path inside /public, for example /experience/media/my-post.png
  image: z.string().regex(/^\/(experience|education)\/media\/[a-z0-9-]+\.(svg|png|jpe?g|webp)$/),
  alt: z.string().min(1),
})

export type MediaItem = z.output<typeof mediaItemSchema>

// A plain bullet, or a titled group of bullets (for example one per course taught).
const highlightSchema = z.union([
  z.string().min(1),
  z.object({
    heading: z.string().min(1),
    items: z.array(z.string().min(1)).min(1),
  }),
])

export const experienceSchema = z.object({
  role: z.string().min(1),
  company: z.string().min(1),
  companyUrl: z.string().startsWith('https://').optional(),
  // Path inside /public, for example /experience/logos/my-company.png
  logo: z.string().regex(/^\/experience\/logos\/[a-z0-9-]+\.(svg|png|jpe?g|webp)$/),
  category: z.string().min(1),
  employmentType: z.string().min(1).optional(),
  // As shown on LinkedIn, for example "Apr 2022 - Jun 2025" or "Aug 2026 - Present".
  dates: z.string().min(1),
  location: z.string().min(1),
  workMode: z.enum(['On-site', 'Hybrid', 'Remote']).optional(),
  highlights: z.array(highlightSchema).min(1),
  media: z.array(mediaItemSchema).default([]),
})

export type ExperienceInput = z.input<typeof experienceSchema>
export type Experience = z.output<typeof experienceSchema>

export const educationLevels = ['Graduate', 'Undergraduate', 'High School'] as const

export const educationSchema = z.object({
  level: z.enum(educationLevels),
  program: z.string().min(1),
  school: z.string().min(1),
  schoolUrl: z.string().startsWith('https://').optional(),
  // Path inside /public, for example /education/logos/my-school.png. Without one, initials show.
  logo: z
    .string()
    .regex(/^\/education\/logos\/[a-z0-9-]+\.(svg|png|jpe?g|webp)$/)
    .optional(),
  // Shown in the placeholder tile when there is no logo, for example "ACS".
  initials: z.string().min(1).max(4).optional(),
  // As shown on LinkedIn, for example "Jun 2025 - Jun 2026" or "2014 - 2018".
  dates: z.string().min(1),
  coursework: z.array(z.string().min(1)).default([]),
  activities: z.string().min(1).optional(),
  media: z.array(mediaItemSchema).default([]),
})

export type EducationInput = z.input<typeof educationSchema>
export type Education = z.output<typeof educationSchema>

export const recommendationSchema = z.object({
  quote: z.string().min(1),
  name: z.string().min(1),
  // The recommender's LinkedIn headline, as written.
  headline: z.string().min(1),
  // How the recommender knew Abhisek, e.g. "Worked on the same team".
  relationship: z.string().min(1),
  date: z.string().min(1),
  profileUrl: z.string().url().optional(),
})

export type RecommendationInput = z.input<typeof recommendationSchema>
