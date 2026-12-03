import { FaArrowUp } from 'react-icons/fa6'
import { site } from '../content/site'
import { SocialLinks } from './SocialLinks'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-nav py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6">
        <a
          href="#home"
          aria-label="Back to top"
          className="flex size-11 items-center justify-center bg-accent text-white transition-opacity hover:opacity-80"
        >
          <FaArrowUp aria-hidden />
        </a>
        <SocialLinks />
        <p className="text-sm text-muted">
          {site.name} <span className="text-accent">©{YEAR}</span>
        </p>
      </div>
    </footer>
  )
}
