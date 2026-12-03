import { Particles, ParticlesProvider } from '@tsparticles/react'
import { useMemo } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { heroOptions, initParticles } from '../lib/particles'

export default function HeroParticles() {
  const isSmallScreen = useMediaQuery('(max-width: 640px)')
  const options = useMemo(() => heroOptions(isSmallScreen), [isSmallScreen])

  return (
    <ParticlesProvider init={initParticles}>
      <Particles id="hero-particles" className="absolute inset-0" options={options} />
    </ParticlesProvider>
  )
}
