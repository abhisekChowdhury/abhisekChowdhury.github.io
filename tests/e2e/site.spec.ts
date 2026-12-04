import { expect, test, type Page } from '@playwright/test'
import { featuredProjects, moreProjects } from '../../src/content/projects'
import { experience } from '../../src/content/experience'

const mainNav = (page: Page) => page.getByRole('navigation', { name: 'Main' })

test('loads without console errors', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto('/')
  await expect(page).toHaveTitle(/Abhisek Chowdhury/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Abhisek')
  await page.waitForLoadState('networkidle')

  expect(errors).toEqual([])
})

test('nav links scroll to each section and highlight it', async ({ page, isMobile }) => {
  await page.goto('/')

  for (const [label, id] of [
    ['About', 'about'],
    ['Work Experience', 'experience'],
    ['Education', 'education'],
    ['Projects', 'projects'],
    ['Recommendations', 'recommendations'],
    ['Contact', 'contact'],
  ] as const) {
    if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click()
    const link = mainNav(page).getByRole('link', { name: label, exact: true })
    await link.click()

    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    await expect(page.locator(`#${id} h2`)).toBeInViewport()
    // On phones the menu closes after a click, so check the link even when it is hidden.
    await expect(page.locator(`#nav-links a[href="#${id}"]`)).toHaveAttribute(
      'aria-current',
      'true',
    )
  }
})

test('"View my work" goes to the projects section', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'View my work' }).click()
  await expect(page.locator('#projects h2')).toBeInViewport()
})

test('featured projects link to their GitHub repos', async ({ page }) => {
  await page.goto('/#projects')

  for (const project of featuredProjects) {
    const row = page.getByRole('article', { name: project.title })
    await expect(row).toBeAttached()
    if (project.repoPrivate) continue
    await expect(row.getByRole('link', { name: /view on github/i })).toHaveAttribute(
      'href',
      project.repoUrl,
    )
  }
})

test('category filters change the project grid', async ({ page }) => {
  await page.goto('/#projects')
  const grid = page.getByRole('list', { name: 'More projects' })
  const filters = page.getByRole('group', { name: 'Filter projects by category' })
  await expect(grid.getByRole('article')).toHaveCount(moreProjects.length)

  await filters.getByRole('button', { name: 'Data and Machine Learning' }).click()
  const dataProjects = moreProjects.filter((p) => p.category === 'Data and Machine Learning')
  await expect(grid.getByRole('article')).toHaveCount(dataProjects.length)

  await filters.getByRole('button', { name: 'All' }).click()
  await expect(grid.getByRole('article')).toHaveCount(moreProjects.length)
})

test('category filters change the work experience list', async ({ page }) => {
  await page.goto('/#experience')
  const section = page.locator('#experience')
  const filters = page.getByRole('group', { name: 'Filter work experience by category' })
  await expect(section.getByRole('article')).toHaveCount(experience.length)

  await filters.getByRole('button', { name: 'Teaching' }).click()
  await expect(section.getByRole('article')).toHaveCount(1)

  await filters.getByRole('button', { name: 'All' }).click()
  await expect(section.getByRole('article')).toHaveCount(experience.length)
})

test('contact form shows errors for empty fields', async ({ page }) => {
  await page.goto('/#contact')
  await page.getByRole('button', { name: 'Send message' }).click()

  await expect(page.getByText('Enter your name.')).toBeVisible()
  await expect(page.getByText('Enter your email.')).toBeVisible()
  await expect(page.getByText(/write a message of at least/i)).toBeVisible()
})

test('every image loads', async ({ page }) => {
  await page.goto('/')
  const sources = await page
    .locator('img')
    .evaluateAll((images) => images.map((image) => (image as HTMLImageElement).src))
  expect(sources.length).toBeGreaterThan(0)
  for (const source of new Set(sources)) {
    const response = await page.request.get(source)
    expect(response.ok(), source).toBe(true)
  }
})

test('the page does not scroll sideways', async ({ page }) => {
  await page.goto('/')
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)
})

test('shows the animated network by default', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#hero-particles canvas')).toBeAttached()
})

test('turns animations off when reduce motion is on', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('#hero-particles')).toHaveCount(0)
  await expect(page.locator('#starfield')).toHaveCount(0)
})

test.describe('phone layout', () => {
  test('hides the nav links behind a menu button', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Phone only')
    await page.goto('/')
    const aboutLink = mainNav(page).getByRole('link', { name: 'About', exact: true })

    await expect(aboutLink).toBeHidden()
    await page.getByRole('button', { name: 'Open menu' }).click()
    await expect(aboutLink).toBeVisible()
  })
})
