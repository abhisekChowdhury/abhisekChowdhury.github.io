import type { Engine, ISourceOptions } from '@tsparticles/engine'
import { loadSlim } from '@tsparticles/slim'

// Must stay the same function for the whole app: tsParticles loads its plugins once.
export async function initParticles(engine: Engine): Promise<void> {
  await loadSlim(engine)
}

// Reads a color from the Tailwind theme in src/index.css, so colors are defined in one place.
function themeColor(name: string, fallback: string): string {
  if (typeof document === 'undefined') return fallback
  const value = getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`)
  return value.trim() || fallback
}

// The connected-dot network behind the hero.
export function heroOptions(isSmallScreen: boolean): ISourceOptions {
  const network = themeColor('network', '#4f7fd6')
  return {
    fullScreen: { enable: false },
    background: { color: { value: 'transparent' } },
    fpsLimit: 60,
    detectRetina: true,
    pauseOnOutsideViewport: true,
    particles: {
      number: {
        value: isSmallScreen ? 45 : 110,
        density: { enable: true, width: 1400, height: 900 },
      },
      paint: { fill: { enable: true, color: { value: network } } },
      shape: { type: 'circle' },
      opacity: { value: { min: 0.35, max: 0.8 } },
      size: { value: { min: 1, max: 2.5 } },
      links: { enable: true, distance: 140, color: network, opacity: 0.4, width: 1 },
      move: { enable: true, speed: 0.6, outModes: 'bounce' },
    },
    interactivity: {
      events: { onHover: { enable: !isSmallScreen, mode: 'grab' } },
      modes: { grab: { distance: 180, links: { opacity: 0.7 } } },
    },
  }
}

// The faint, slowly drifting stars behind the whole page.
export function starfieldOptions(isSmallScreen: boolean): ISourceOptions {
  const colors = [
    themeColor('network', '#4f7fd6'),
    themeColor('accent', '#ff4d6d'),
    themeColor('violet-light', '#6d5cf0'),
  ]
  return {
    fullScreen: { enable: false },
    background: { color: { value: 'transparent' } },
    fpsLimit: 30,
    detectRetina: true,
    particles: {
      number: {
        value: isSmallScreen ? 50 : 120,
        density: { enable: true, width: 1400, height: 900 },
      },
      paint: { fill: { enable: true, color: { value: colors } } },
      shape: { type: 'circle' },
      opacity: { value: { min: 0.15, max: 0.55 } },
      size: { value: { min: 0.5, max: 1.6 } },
      move: { enable: true, speed: 0.15, random: true, outModes: 'out' },
    },
  }
}
