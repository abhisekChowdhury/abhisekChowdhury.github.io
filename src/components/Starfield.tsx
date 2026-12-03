import { Particles, ParticlesProvider } from '@tsparticles/react'
import { useMemo } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { initParticles, starfieldOptions } from '../lib/particles'

export default function Starfield() {
  const isSmallScreen = useMediaQuery('(max-width: 640px)')
  const options = useMemo(() => starfieldOptions(isSmallScreen), [isSmallScreen])

  return (
    <ParticlesProvider init={initParticles}>
      <Particles
        id="starfield"
        className="pointer-events-none fixed inset-0 -z-10"
        options={options}
      />
    </ParticlesProvider>
  )
}
