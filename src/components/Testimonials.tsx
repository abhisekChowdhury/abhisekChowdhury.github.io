import { testimonials } from '../content/testimonials'
import { SectionTitle } from './SectionTitle'

export function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <SectionTitle>Testimonials</SectionTitle>
      {testimonials.length > 0 ? (
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <figure
              key={`${testimonial.name}-${testimonial.date}`}
              className="flex flex-col rounded-lg border border-white/10 bg-surface p-6 md:p-8"
            >
              <blockquote className="flex-1 text-lg leading-relaxed text-muted">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 font-semibold text-white">
                {testimonial.profileUrl ? (
                  <a
                    href={testimonial.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline-link"
                  >
                    {testimonial.name}
                  </a>
                ) : (
                  testimonial.name
                )}
                <span className="block font-normal text-muted">{testimonial.headline}</span>
                <span className="mt-1 block text-sm font-normal text-accent">
                  {testimonial.relationship} · {testimonial.date}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <p className="mx-auto max-w-2xl px-6 text-center text-lg text-muted">
          Testimonials will be added when recommendations are available to share.
        </p>
      )}
    </section>
  )
}
