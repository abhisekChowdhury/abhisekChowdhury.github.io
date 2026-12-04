import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Experience } from '../../src/components/Experience'
import { Testimonials } from '../../src/components/Testimonials'
import { testimonials } from '../../src/content/testimonials'

describe('profile sections', () => {
  it('shows verified experience highlights and links to LinkedIn', () => {
    render(<Experience />)

    expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument()
    expect(
      screen.getByRole('article', { name: 'Software Engineer at LandSure Systems' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/100K\+ users/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View full experience on LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/abhisek-chowdhury/',
    )
  })

  it('shows every published recommendation and nothing else', () => {
    render(<Testimonials />)

    expect(screen.getByRole('heading', { name: 'Testimonials' })).toBeInTheDocument()
    expect(screen.getAllByRole('figure')).toHaveLength(testimonials.length)
    for (const testimonial of testimonials) {
      expect(screen.getByText(testimonial.name)).toBeInTheDocument()
      expect(
        screen.getByText((_, element) => element?.textContent === `“${testimonial.quote}”`),
      ).toBeInTheDocument()
    }
    expect(
      screen.queryByText('Testimonials will be added when recommendations are available to share.'),
    ).not.toBeInTheDocument()
  })
})
