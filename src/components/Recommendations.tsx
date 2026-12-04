import { recommendations } from '../content/recommendations'
import { SectionTitle } from './SectionTitle'

export function Recommendations() {
  return (
    <section id="recommendations" className="section">
      <SectionTitle>Recommendations</SectionTitle>
      {recommendations.length > 0 ? (
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2">
          {recommendations.map((recommendation) => (
            <figure
              key={`${recommendation.name}-${recommendation.date}`}
              className="flex flex-col rounded-lg border border-white/10 bg-surface p-6 md:p-8"
            >
              <blockquote className="flex-1 text-lg leading-relaxed text-muted">
                “{recommendation.quote}”
              </blockquote>
              <figcaption className="mt-6 font-semibold text-white">
                {recommendation.profileUrl ? (
                  <a
                    href={recommendation.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline-link"
                  >
                    {recommendation.name}
                  </a>
                ) : (
                  recommendation.name
                )}
                <span className="block font-normal text-muted">{recommendation.headline}</span>
                <span className="mt-1 block text-sm font-normal text-accent">
                  {recommendation.relationship} · {recommendation.date}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <p className="mx-auto max-w-2xl px-6 text-center text-lg text-muted">
          Recommendations will be added when they are available to share.
        </p>
      )}
    </section>
  )
}
