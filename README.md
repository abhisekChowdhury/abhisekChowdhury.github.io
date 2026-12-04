# abhisekchowdhury.github.io

My personal portfolio website: projects, skills, and a contact form.

- Live: https://abhisekchowdhury.github.io
- Custom domain (once approved): https://abhisekchowdhury.is-a.dev

## Tech stack

| Part                      | Tool                                              |
| ------------------------- | ------------------------------------------------- |
| Framework                 | React 19, TypeScript, Vite                        |
| Styling                   | Tailwind CSS (colors and font in `src/index.css`) |
| Dot network and starfield | tsParticles                                       |
| Scroll animations         | Motion                                            |
| Content checks            | Zod                                               |
| Contact form              | Formspree (no backend)                            |
| Tests                     | Vitest, React Testing Library, Playwright         |
| Lint and format           | oxlint, Prettier                                  |
| Hosting                   | GitHub Pages, deployed by GitHub Actions          |

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer (the LTS version is fine) and Git.

```bash
git clone https://github.com/abhisekChowdhury/abhisekChowdhury.github.io.git
cd abhisekChowdhury.github.io
npm install
npm run dev
```

Open http://localhost:5173. The page reloads every time you save a file.

In VS Code, accept the recommended extensions when prompted. They add linting, formatting, Tailwind class suggestions, and buttons to run tests from the editor.

## Scripts

| Command              | What it does                                                    |
| -------------------- | --------------------------------------------------------------- |
| `npm run dev`        | Start the dev server with hot reload                            |
| `npm run build`      | Type-check and build the production site into `dist/`           |
| `npm run preview`    | Serve the production build locally                              |
| `npm run lint`       | Run oxlint and check formatting                                 |
| `npm run format`     | Fix formatting with Prettier                                    |
| `npm run typecheck`  | Run the TypeScript checker                                      |
| `npm test`           | Run unit and component tests once                               |
| `npm run test:watch` | Rerun unit tests on every save                                  |
| `npm run test:e2e`   | Build the site and run browser tests on desktop and phone sizes |
| `npm run check`      | Everything above, in the same order as CI                       |

Before the first `npm run test:e2e`, install the test browser once:

```bash
npx playwright install chromium
```

## Edit the content

All text and data live in `src/content/`. You should not need to touch the components to change what the site says.

| File                 | What it holds                                                   |
| -------------------- | --------------------------------------------------------------- |
| `site.ts`            | Name, hero line, bio, social links, avatar, Formspree form ID   |
| `projects.ts`        | Every project. The first 4 marked `featured` get the large rows |
| `experience.ts`      | Professional experience and accomplishments                     |
| `education.ts`       | Degrees and schools, with coursework and activities             |
| `recommendations.ts` | Recommendations approved for publication                        |
| `skills.ts`          | Skill tiles in the About section                                |
| `schema.ts`          | The rules each content entry must follow (checked by the tests) |

### Add a project

1. Put a screenshot in `public/screenshots/` (PNG, JPG, WebP, or SVG; about 1200 x 750 works well).
2. Add an entry to `rawProjects` in `src/content/projects.ts`.
3. Run `npm test`. The content tests fail if a field is missing, a link is not on your GitHub, or the screenshot file does not exist.

### Change the colors or font

Edit the `@theme` block at the top of `src/index.css`. The particle animations read the same variables, so one change updates everything.

### Connect the contact form

1. Create a free form at https://formspree.io.
2. Copy the form ID (the part after `/f/` in the form URL).
3. Paste it into `formspreeId` in `src/content/site.ts`.

Until then, the form validates input and tells visitors it is not connected yet.

## Project structure

```
src/
  components/   Nav, Hero, About, Projects, ProjectRow, ProjectGrid, Contact, Footer, ...
  content/      site.ts, projects.ts, skills.ts, schema.ts
  hooks/        useActiveSection, useMediaQuery, useScrolled
  lib/          contact form logic, particle settings
public/
  screenshots/  one image per project
tests/
  unit/         content, component, and form logic tests (Vitest)
  e2e/          full-page browser tests (Playwright)
.github/workflows/deploy.yml
```

## Deployment

Every push to `main` runs lint, type-check, unit tests, the build, and the browser tests. The site deploys to GitHub Pages only if all of them pass. Pull requests run the same checks without deploying.

## Custom domain

The domain `abhisekchowdhury.is-a.dev` comes from [is-a.dev](https://is-a.dev), a free subdomain service for developers. It points a CNAME record at `abhisekchowdhury.github.io`. After the request is approved, set the custom domain under **Settings > Pages** and turn on **Enforce HTTPS**.
