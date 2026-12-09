import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Nav } from '../../src/components/Nav'

describe('Nav', () => {
  it('links to every section', () => {
    render(<Nav activeSection="home" />)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    for (const [label, id] of [
      ['Home', 'home'],
      ['About', 'about'],
      ['Work Experience', 'experience'],
      ['Education', 'education'],
      ['Projects', 'projects'],
      ['Recommendations', 'recommendations'],
      ['Contact', 'contact'],
    ]) {
      expect(within(nav).getByRole('link', { name: label })).toHaveAttribute('href', `#${id}`)
    }
  })

  it('marks only the active section as current', () => {
    render(<Nav activeSection="projects" />)
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'true')
    expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current')
  })

  it('opens and closes the phone menu', async () => {
    const user = userEvent.setup()
    render(<Nav activeSection="home" />)

    const openButton = screen.getByRole('button', { name: 'Open menu' })
    expect(openButton).toHaveAttribute('aria-expanded', 'false')

    await user.click(openButton)
    const closeButton = screen.getByRole('button', { name: 'Close menu' })
    expect(closeButton).toHaveAttribute('aria-expanded', 'true')

    // Picking a link closes the menu again.
    await user.click(screen.getByRole('link', { name: 'About' }))
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })
})
