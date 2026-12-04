import { useState } from 'react'
import { experienceEntries } from '../content/experience'
import { site } from '../content/site'
import { ALL, CategoryFilter } from './CategoryFilter'
import { EntryHeader } from './EntryHeader'
import { MediaGallery } from './MediaGallery'
import { SectionTitle } from './SectionTitle'

// Filter buttons in the order categories first appear: the lead category, then the rest.
const categories = [ALL, ...new Set(experienceEntries.map((entry) => entry.category))]

export function Experience() {
  const [activeCategory, setActiveCategory] = useState<string>(ALL)
  const visible =
    activeCategory === ALL
      ? experienceEntries
      : experienceEntries.filter((entry) => entry.category === activeCategory)

  return (
    <section id="experience" className="section">
      <SectionTitle>Work Experience</SectionTitle>
      <CategoryFilter
        categories={categories}
        active={activeCategory}
        onChange={setActiveCategory}
        label="Filter work experience by category"
        className="mx-auto mb-10 max-w-4xl px-6"
      />
      <div className="mx-auto max-w-4xl space-y-8 px-6">
        {visible.map((entry) => (
          <article
            key={`${entry.company}-${entry.role}`}
            aria-label={`${entry.role} at ${entry.company}`}
            className="rounded-lg border border-white/10 bg-surface p-6 md:p-8"
          >
            <EntryHeader
              label={entry.category}
              title={entry.role}
              organization={entry.company}
              organizationUrl={entry.companyUrl}
              logo={entry.logo}
              details={[entry.employmentType, entry.dates, entry.location, entry.workMode]}
            />

            <ul className="mt-6 list-inside list-disc space-y-3 text-muted marker:text-accent">
              {entry.highlights.map((highlight) =>
                typeof highlight === 'string' ? (
                  <li key={highlight}>{highlight}</li>
                ) : (
                  <li key={highlight.heading} className="list-none">
                    <p className="font-semibold text-white">{highlight.heading}</p>
                    <ul className="mt-2 list-inside list-disc space-y-2 marker:text-accent">
                      {highlight.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </li>
                ),
              )}
            </ul>

            <MediaGallery items={entry.media} />
          </article>
        ))}
        <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="underline-link">
          View full experience on LinkedIn
        </a>
      </div>
    </section>
  )
}
