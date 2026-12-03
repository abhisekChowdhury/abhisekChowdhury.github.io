import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Experience } from '../../src/components/Experience'
import { Testimonials } from '../../src/components/Testimonials'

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

  it('does not invent testimonials when no recommendations are provided', () => {
    render(<Testimonials />)

    expect(screen.getByRole('heading', { name: 'Testimonials' })).toBeInTheDocument()
    expect(
      screen.getByText('Testimonials will be added when recommendations are available to share.'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('figure')).not.toBeInTheDocument()
  })
})
