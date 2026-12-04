import { useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'
import type { SectionId } from '../content/site'
import { useScrolled } from '../hooks/useScrolled'

const NAV_LINKS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Work Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'recommendations', label: 'Recommendations' },
  { id: 'contact', label: 'Contact' },
]

interface NavProps {
  activeSection: SectionId
}

export function Nav({ activeSection }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled(40)
  const solid = scrolled || menuOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'bg-nav shadow-lg shadow-black/30' : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <a href="#home" className="text-lg font-bold tracking-wider text-white">
          AC<span className="text-accent">.</span>
        </a>

        <button
          type="button"
          className="p-2 text-xl text-white lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FaXmark aria-hidden /> : <FaBars aria-hidden />}
        </button>

        <ul
          id="nav-links"
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } absolute inset-x-0 top-16 flex-col gap-1 bg-nav px-6 pb-4 lg:static lg:flex lg:flex-row lg:gap-6 lg:bg-transparent lg:p-0`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-2 text-lg tracking-wide transition-colors lg:py-0 ${
                    isActive ? 'text-accent' : 'text-white hover:text-accent'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
