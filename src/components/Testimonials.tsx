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
              key={`${testimonial.name}-${testimonial.company}`}
              className="rounded-lg border border-white/10 bg-surface p-6 md:p-8"
            >
              <blockquote className="text-lg leading-relaxed text-muted">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 font-semibold text-white">
                {testimonial.name}
                <span className="block font-normal text-muted">
                  {testimonial.role}, {testimonial.company}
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
