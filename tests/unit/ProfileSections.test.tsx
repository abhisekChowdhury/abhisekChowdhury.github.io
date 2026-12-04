import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Experience } from '../../src/components/Experience'
import { Recommendations } from '../../src/components/Recommendations'
import { recommendations } from '../../src/content/recommendations'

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
    render(<Recommendations />)

    expect(screen.getByRole('heading', { name: 'Recommendations' })).toBeInTheDocument()
    expect(screen.getAllByRole('figure')).toHaveLength(recommendations.length)
    for (const recommendation of recommendations) {
      expect(screen.getByText(recommendation.name)).toBeInTheDocument()
      expect(
        screen.getByText((_, element) => element?.textContent === `“${recommendation.quote}”`),
      ).toBeInTheDocument()
    }
    expect(
      screen.queryByText('Recommendations will be added when they are available to share.'),
    ).not.toBeInTheDocument()
  })
})
