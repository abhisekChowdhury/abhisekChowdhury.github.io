import { useEffect, useState } from 'react'

// True once the page has scrolled past `offset` pixels. Used to give the nav a solid background.
export function useScrolled(offset: number): boolean {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > offset)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [offset])

  return scrolled
}
