import { experience } from '../content/experience'
import { site } from '../content/site'
import { SectionTitle } from './SectionTitle'

export function Experience() {
  return (
    <section id="experience" className="section">
      <SectionTitle>Experience</SectionTitle>
      <div className="mx-auto max-w-4xl space-y-8 px-6">
        {experience.map((entry) => (
          <article
            key={`${entry.company}-${entry.role}`}
            aria-label={`${entry.role} at ${entry.company}`}
            className="rounded-lg border border-white/10 bg-surface p-6 md:p-8"
          >
            <h3 className="text-2xl font-bold text-white">{entry.role}</h3>
            <p className="mt-1 text-lg text-accent">{entry.company}</p>
            <ul className="mt-6 list-inside list-disc space-y-3 text-muted marker:text-accent">
              {entry.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
        <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="underline-link">
          View full experience on LinkedIn
        </a>
      </div>
    </section>
  )
}
