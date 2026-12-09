// Everything about the site owner lives here. Edit this file to change the text on the page.

export const SECTION_IDS = [
  'home',
  'about',
  'experience',
  'education',
  'projects',
  'recommendations',
  'contact',
] as const
export type SectionId = (typeof SECTION_IDS)[number]

export const site = {
  name: 'Abhisek Chowdhury',
  firstName: 'Abhisek',
  role: 'Software Engineer',
  heroLine: 'I build products people use at scale and find value for.',
  bio: [
    'I am a Software Engineer and I come with about 5 years of experience working and building Full Stack applications. I like building products that people use at scale and find real value in.',
    'I worked at LandSure Systems, where I migrated a legacy backend to Spring Boot microservices serving 100K+ users, which helped cut core system performance times from about 8 seconds to under 1, and rebuilt 10+ workflows in Angular.',
    'I hold an MS in Information Systems from the University of Washington. Right now I am building AI applications with RAG and LLM agents.',
  ],
  // Leave empty to show the outline avatar. Set to a file in /public, for example /avatar.jpg
  avatarUrl: '',
  links: {
    github: 'https://github.com/abhisekChowdhury',
    linkedin: 'https://www.linkedin.com/in/abhisek-chowdhury/',
    // Leave empty to hide the email link.
    email: '',
  },
  // Form ID from formspree.io (the part after /f/). Leave empty until the form is set up.
  formspreeId: '',
}
