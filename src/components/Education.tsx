import { educationEntries } from '../content/education'
import { EntryHeader } from './EntryHeader'
import { MediaGallery } from './MediaGallery'
import { SectionTitle } from './SectionTitle'

export function Education() {
  return (
    <section id="education" className="section">
      <SectionTitle>Education</SectionTitle>
      <div className="mx-auto max-w-4xl space-y-8 px-6">
        {educationEntries.map((entry) => (
          <article
            key={`${entry.school}-${entry.program}`}
            aria-label={`${entry.program} at ${entry.school}`}
            className="rounded-lg border border-white/10 bg-surface p-6 md:p-8"
          >
            <EntryHeader
              label={entry.level}
              title={entry.program}
              organization={entry.school}
              organizationUrl={entry.schoolUrl}
              logo={entry.logo}
              initials={entry.initials}
              details={[entry.dates]}
            />

            {entry.coursework.length > 0 && (
              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
                  Coursework
                </h4>
                <ul
                  aria-label={`Coursework at ${entry.school}`}
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {entry.coursework.map((course) => (
                    <li
                      key={course}
                      className="rounded-md border border-white/15 px-3 py-1 text-sm text-muted"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {entry.activities && (
              <p className="mt-6 text-muted">
                <span className="font-semibold text-white">Activities and societies:</span>{' '}
                {entry.activities}
              </p>
            )}

            <MediaGallery items={entry.media} />
          </article>
        ))}
      </div>
    </section>
  )
}
