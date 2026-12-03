import { z } from 'zod'
import { GITHUB_PROFILE, projectSchema, type ProjectInput } from './schema'

const repo = (name: string) => `${GITHUB_PROFILE}/${name}`

// To add a project: add one entry below and put its screenshot in public/screenshots.
// The content tests check every entry, so a typo fails `npm test` instead of the live site.
export const rawProjects: ProjectInput[] = [
  // Featured (large rows), in display order
  {
    slug: 'k8s-docs-assistant',
    title: 'Kubernetes Docs Assistant',
    description:
      'A RAG assistant over the official Kubernetes docs, with cited answers, hybrid search, and an evaluation gate in CI.',
    category: 'AI Engineering',
    tech: ['Python', 'RAG', 'Cohere', 'Kubernetes'],
    repoUrl: repo('k8s-docs-assistant'),
    screenshot: '/screenshots/k8s-docs-assistant.svg',
    featured: true,
  },
  {
    slug: 'ai-support-agent',
    title: 'E-Commerce AI Support Agent',
    description:
      'Full-stack AI-powered customer support system with automated ticket resolution and intelligent escalation for fraud, legal, and complex issues.',
    category: 'AI Engineering',
    tech: ['FastAPI', 'React', 'TypeScript', 'Gemini API'],
    repoUrl: repo('ai-support-agent'),
    screenshot: '/screenshots/ai-support-agent.svg',
    featured: true,
  },
  {
    slug: 'campus-explorer',
    title: 'IIEST Shibpur Campus Explorer',
    description:
      'A 3D open-world exploration game of the IIEST Shibpur campus, with real-time AI guides for students who have never visited.',
    category: 'Game Development',
    tech: ['Unity', 'C#', 'Groq API', 'Mixamo'],
    repoUrl: repo('campus-exploration-game'),
    liveUrl: 'https://abhisekc.itch.io/campus',
    liveLabel: 'Play on itch.io',
    screenshot: '/screenshots/campus-explorer.svg',
    featured: true,
  },
  {
    slug: 'context-switch',
    title: 'Context Switch',
    description:
      'An iOS app that tracks deep work, focus sessions, and meeting load, built with Swift 6, SwiftUI, and WidgetKit.',
    category: 'Full-Stack and Mobile',
    tech: ['Swift 6', 'SwiftUI', 'WidgetKit'],
    repoUrl: repo('context-switch'),
    screenshot: '/screenshots/context-switch.svg',
    featured: true,
  },

  // More projects (grid)
  {
    slug: 'used-tire-shop',
    title: 'Used Tire Shop Website',
    description:
      "A website for a non-profit used tire shop, built for a Master's business competition.",
    category: 'Full-Stack and Mobile',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    repoUrl: repo('university-used-tires'),
    repoPrivate: true,
    screenshot: '/screenshots/used-tire-shop.svg',
  },
  {
    slug: 'chore-calendar',
    title: 'Chore Calendar',
    description: 'A full-stack chore scheduling app with recurring chores on a calendar.',
    category: 'Full-Stack and Mobile',
    tech: ['React', 'TypeScript', 'Express', 'SQLite'],
    repoUrl: repo('calendar'),
    screenshot: '/screenshots/chore-calendar.svg',
  },
  {
    slug: 'bike-rental',
    title: 'Bike Rental Application',
    description: 'A bike rental application built using Kotlin, Flask, and MongoDB.',
    category: 'Full-Stack and Mobile',
    tech: ['Kotlin', 'Flask', 'MongoDB'],
    repoUrl: repo('BikeRentalApplication'),
    screenshot: '/screenshots/bike-rental.svg',
  },
  {
    slug: 'hotel-management',
    title: 'Hotel Management App',
    description:
      'A Windows application for hotel management with room booking, cancellations, and admin features.',
    category: 'Full-Stack and Mobile',
    tech: ['Windows', 'T-SQL'],
    repoUrl: repo('Hotel-Management-App'),
    screenshot: '/screenshots/hotel-management.svg',
  },
  {
    slug: 'airbnb-booking',
    title: 'Airbnb Booking App',
    description: 'An Android application for booking Airbnb listings using Kotlin and MongoDB.',
    category: 'Full-Stack and Mobile',
    tech: ['Kotlin', 'Android', 'MongoDB'],
    repoUrl: repo('AirbnbBookingApp'),
    screenshot: '/screenshots/airbnb-booking.svg',
  },
  {
    slug: 'olympics',
    title: 'Olympics Medal Prediction',
    description: 'An ML pipeline and dashboard for predicting Olympic medal outcomes.',
    category: 'Data and Machine Learning',
    tech: ['Python', 'Machine Learning', 'Dashboard'],
    repoUrl: repo('olympics'),
    screenshot: '/screenshots/olympics.svg',
  },
  {
    slug: 'milagro-forecasting',
    title: 'Milagro Store Profitability Forecasting',
    description: 'A regression-based model for predicting new restaurant location profitability.',
    category: 'Data and Machine Learning',
    tech: ['Python', 'Jupyter', 'Regression'],
    repoUrl: repo('milagro-store-profitability-forecasting'),
    screenshot: '/screenshots/milagro-forecasting.svg',
  },
  {
    slug: 'parole-risk',
    title: 'Parole Violation Risk Modeling',
    description: 'A logistic regression model for risk prediction with bias analysis.',
    category: 'Data and Machine Learning',
    tech: ['Python', 'Jupyter', 'Logistic Regression'],
    repoUrl: repo('parole-violation-risk-modeling'),
    screenshot: '/screenshots/parole-risk.svg',
  },
]

export const projects = z.array(projectSchema).parse(rawProjects)
export const featuredProjects = projects.filter((project) => project.featured)
export const moreProjects = projects.filter((project) => !project.featured)
