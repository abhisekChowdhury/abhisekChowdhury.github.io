import type { ExperienceInput } from './schema'

// Based on the experience details already published in the site bio.
export const experience: ExperienceInput[] = [
  {
    role: 'Software Engineer',
    company: 'LandSure Systems',
    highlights: [
      'Migrated a legacy backend to Spring Boot microservices serving 100K+ users.',
      'Reduced response times from about 8 seconds to under 1 second.',
      'Rebuilt 10+ workflows in Angular.',
    ],
  },
]
