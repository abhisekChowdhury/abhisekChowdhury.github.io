import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Education } from '../../src/components/Education'
import { Experience } from '../../src/components/Experience'
import { Recommendations } from '../../src/components/Recommendations'
import { education } from '../../src/content/education'
import { experience } from '../../src/content/experience'
import { recommendations } from '../../src/content/recommendations'

describe('profile sections', () => {
  it('shows verified experience highlights and links to LinkedIn', () => {
    render(<Experience />)

    expect(screen.getByRole('heading', { name: 'Work Experience' })).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(experience.length)
    const landsure = screen.getByRole('article', {
      name: 'Software Engineer 2/ Product Manager at LandSure Systems Ltd.',
    })
    expect(within(landsure).getByRole('img', { name: 'LandSure Systems Ltd. logo' })).toBeVisible()
    expect(within(landsure).getByRole('link', { name: 'LandSure Systems Ltd.' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/company/2842970/',
    )
    expect(within(landsure).getByText(/reduce page-load times by up to 90%/)).toBeInTheDocument()
    expect(
      within(landsure).getByRole('link', { name: /Sprout, our first Hackathon/ }),
    ).toHaveAttribute(
      'href',
      'https://www.linkedin.com/feed/update/urn:li:activity:7270500189314936832/',
    )
    const teaching = screen.getByRole('article', {
      name: 'Graduate Teaching Assistant at University of Washington',
    })
    expect(within(teaching).getByText(/MKTG 454 - Strategic Product Management/)).toBeVisible()
    expect(screen.getByRole('link', { name: 'View full experience on LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/abhisek-chowdhury/',
    )
  })

  it('lists Software Engineering roles and their filter first', () => {
    render(<Experience />)

    const filters = screen.getByRole('group', { name: 'Filter work experience by category' })
    const buttons = within(filters).getAllByRole('button')
    expect(buttons.map((button) => button.textContent).slice(0, 2)).toEqual([
      'All',
      'Software Engineering',
    ])

    const engineering = experience.filter((entry) => entry.category === 'Software Engineering')
    const shown = screen.getAllByRole('article').map((card) => card.getAttribute('aria-label'))
    expect(shown.slice(0, engineering.length)).toEqual(
      engineering.map((entry) => `${entry.role} at ${entry.company}`),
    )
    expect(shown).toHaveLength(experience.length)
  })

  it('filters work experience by category', async () => {
    const user = userEvent.setup()
    render(<Experience />)
    const filters = screen.getByRole('group', { name: 'Filter work experience by category' })

    await user.click(within(filters).getByRole('button', { name: 'Teaching' }))
    expect(within(filters).getByRole('button', { name: 'Teaching' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(
      screen.getByRole('article', {
        name: 'Graduate Teaching Assistant at University of Washington',
      }),
    ).toBeInTheDocument()

    await user.click(within(filters).getByRole('button', { name: 'Software Engineering' }))
    expect(screen.getAllByRole('article')).toHaveLength(
      experience.filter((entry) => entry.category === 'Software Engineering').length,
    )

    await user.click(within(filters).getByRole('button', { name: 'All' }))
    expect(screen.getAllByRole('article')).toHaveLength(experience.length)
  })

  it('shows every school newest first, with coursework, activities and media', () => {
    render(<Education />)

    expect(screen.getByRole('heading', { name: 'Education' })).toBeInTheDocument()
    expect(screen.getAllByRole('article').map((card) => card.getAttribute('aria-label'))).toEqual(
      education.map((entry) => `${entry.program} at ${entry.school}`),
    )

    const foster = screen.getByRole('article', {
      name: 'Master of Science - MS, Information Systems at UW Foster School of Business',
    })
    expect(
      within(foster).getByRole('img', { name: 'UW Foster School of Business logo' }),
    ).toBeVisible()
    expect(
      within(within(foster).getByRole('list', { name: /Coursework/ })).getByText(
        'Product Management',
      ),
    ).toBeInTheDocument()
    expect(within(foster).getByRole('link', { name: /Dawg Dash 2025/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/abhisek-chowdhury/overlay/Education/1104966643/treasury/',
    )

    const iiest = screen.getByRole('article', { name: /IIEST/ })
    expect(within(iiest).getByText(/Chatarsis - Photography Club, Skating Club/)).toBeVisible()
    expect(within(iiest).queryByRole('list', { name: /Coursework/ })).not.toBeInTheDocument()

    // High schools are left off on purpose.
    expect(screen.queryByText('High School')).not.toBeInTheDocument()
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
