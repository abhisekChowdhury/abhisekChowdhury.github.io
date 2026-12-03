import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6'
import { site } from '../content/site'

export function SocialLinks({ className = '' }: { className?: string }) {
  const links = [
    { label: 'GitHub', href: site.links.github, icon: FaGithub },
    { label: 'LinkedIn', href: site.links.linkedin, icon: FaLinkedin },
    ...(site.links.email
      ? [{ label: 'Email', href: `mailto:${site.links.email}`, icon: FaEnvelope }]
      : []),
  ]

  return (
    <ul className={`flex items-center gap-6 ${className}`}>
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target={link.href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener noreferrer"
            aria-label={link.label}
            className="text-2xl text-white transition-colors hover:text-accent"
          >
            <link.icon aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  )
}
