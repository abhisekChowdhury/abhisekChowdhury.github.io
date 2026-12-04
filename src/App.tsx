import { MotionConfig } from 'motion/react'
import { lazy, Suspense } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { Recommendations } from './components/Recommendations'
import { SECTION_IDS } from './content/site'
import { useActiveSection } from './hooks/useActiveSection'
import { usePrefersReducedMotion } from './hooks/useMediaQuery'

// Loaded after the page renders, so the animation library does not slow down the first paint.
const Starfield = lazy(() => import('./components/Starfield'))

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS)
  const reducedMotion = usePrefersReducedMotion()

  return (
    // "user" turns off Motion animations for visitors who have reduce motion on.
    <MotionConfig reducedMotion="user">
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      {!reducedMotion && (
        <Suspense fallback={null}>
          <Starfield />
        </Suspense>
      )}
      <Nav activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
