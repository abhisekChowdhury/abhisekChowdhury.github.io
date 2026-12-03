import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ProjectGrid } from '../../src/components/ProjectGrid'
import { moreProjects } from '../../src/content/projects'

const gridItems = () =>
  within(screen.getByRole('list', { name: 'More projects' })).getAllByRole('article')

describe('ProjectGrid', () => {
  it('shows every project with "All" selected', () => {
    render(<ProjectGrid projects={moreProjects} />)
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true')
    expect(gridItems()).toHaveLength(moreProjects.length)
  })

  it('only offers filters for categories that have projects', () => {
    render(<ProjectGrid projects={moreProjects} />)
    const group = screen.getByRole('group', { name: 'Filter projects by category' })
    const expected = ['All', ...new Set(moreProjects.map((project) => project.category))]
    expect(
      within(group)
        .getAllByRole('button')
        .map((button) => button.textContent),
    ).toEqual(expected)
  })

  it('filters the grid by category', async () => {
    const user = userEvent.setup()
    render(<ProjectGrid projects={moreProjects} />)

    await user.click(screen.getByRole('button', { name: 'Data and Machine Learning' }))

    const expected = moreProjects.filter((p) => p.category === 'Data and Machine Learning')
    expect(gridItems()).toHaveLength(expected.length)
    expect(screen.getByRole('button', { name: 'Data and Machine Learning' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'false')
  })
})
