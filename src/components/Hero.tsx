import { lazy, Suspense } from 'react'
import { FaArrowDown } from 'react-icons/fa6'
import { site } from '../content/site'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'

const HeroParticles = lazy(() => import('./HeroParticles'))

export function Hero() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section
      id="home"
      className="relative flex min-h-svh items-center justify-center overflow-hidden"
    >
      {!reducedMotion && (
        <Suspense fallback={null}>
          <HeroParticles />
        </Suspense>
      )}
      <div className="relative z-10 px-6 text-center">
        <h1 className="text-3xl leading-snug font-light text-white sm:text-5xl sm:leading-tight">
          Hello, I am <span className="font-normal text-accent">{site.firstName}</span>.
          <br />
          {site.heroLine}
        </h1>
        <a href="#projects" className="btn-outline mt-10">
          View my work
          <FaArrowDown aria-hidden />
        </a>
      </div>
    </section>
  )
}
