import { useState } from 'react'
import { experienceEntries } from '../content/experience'
import { site } from '../content/site'
import { ALL, CategoryFilter } from './CategoryFilter'
import { SectionTitle } from './SectionTitle'

// Filter buttons in the order categories first appear, so the newest role's category comes first.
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
        {visible.map((entry) => {
          const details = [entry.employmentType, entry.dates, entry.location, entry.workMode]
          return (
            <article
              key={`${entry.company}-${entry.role}`}
              aria-label={`${entry.role} at ${entry.company}`}
              className="rounded-lg border border-white/10 bg-surface p-6 md:p-8"
            >
              <div className="flex items-start gap-4">
                <img
                  src={entry.logo}
                  alt={`${entry.company} logo`}
                  width={56}
                  height={56}
                  loading="lazy"
                  className="h-14 w-14 shrink-0 rounded-md bg-white object-contain"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold uppercase tracking-wide text-accent">
                    {entry.category}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-white">{entry.role}</h3>
                  <p className="mt-1 text-lg">
                    {entry.companyUrl ? (
                      <a
                        href={entry.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="underline-link text-accent"
                      >
                        {entry.company}
                      </a>
                    ) : (
                      <span className="text-accent">{entry.company}</span>
                    )}
                  </p>
                  <p className="mt-1 text-sm text-muted">{details.filter(Boolean).join(' · ')}</p>
                </div>
              </div>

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

              {entry.media.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
                    Media
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {entry.media.map((item) => (
                      <li key={item.url}>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group block overflow-hidden rounded-md border border-white/10"
                        >
                          <img
                            src={item.image}
                            alt={item.alt}
                            width={394}
                            height={221}
                            loading="lazy"
                            className="aspect-video w-full object-cover transition-opacity group-hover:opacity-80"
                          />
                          <span className="block p-3 text-sm text-muted group-hover:text-white">
                            {item.title}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          )
        })}
        <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="underline-link">
          View full experience on LinkedIn
        </a>
      </div>
    </section>
  )
}
