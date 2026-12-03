import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ProjectRow } from '../../src/components/ProjectRow'
import { projectSchema, type Project } from '../../src/content/schema'

function makeProject(overrides: Partial<Project> = {}): Project {
  return projectSchema.parse({
    slug: 'sample',
    title: 'Sample Project',
    description: 'A sample project for tests.',
    category: 'AI Engineering',
    tech: ['Python', 'React'],
    repoUrl: 'https://github.com/abhisekChowdhury/sample',
    screenshot: '/screenshots/sample.svg',
    ...overrides,
  })
}

describe('ProjectRow', () => {
  it('shows the title, description, tech and screenshot', () => {
    render(<ProjectRow project={makeProject()} />)
    const article = screen.getByRole('article', { name: 'Sample Project' })
    expect(article).toHaveTextContent('A sample project for tests.')
    expect(screen.getByText('Python')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Sample Project screenshot' })).toHaveAttribute(
      'src',
      '/screenshots/sample.svg',
    )
  })

  it('links to the GitHub repo in a new tab', () => {
    render(<ProjectRow project={makeProject()} />)
    const link = screen.getByRole('link', { name: /view on github/i })
    expect(link).toHaveAttribute('href', 'https://github.com/abhisekChowdhury/sample')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('shows a live demo link only when the project has one', () => {
    const { unmount } = render(<ProjectRow project={makeProject()} />)
    expect(screen.queryByRole('link', { name: /live demo/i })).not.toBeInTheDocument()
    unmount()

    render(
      <ProjectRow
        project={makeProject({ liveUrl: 'https://example.com', liveLabel: 'Play on itch.io' })}
      />,
    )
    expect(screen.getByRole('link', { name: /play on itch\.io/i })).toHaveAttribute(
      'href',
      'https://example.com',
    )
  })

  it('shows a private label instead of a GitHub link for private repos', () => {
    render(<ProjectRow project={makeProject({ repoPrivate: true })} />)
    expect(screen.getByText('Private repository')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /view on github/i })).not.toBeInTheDocument()
  })
})
