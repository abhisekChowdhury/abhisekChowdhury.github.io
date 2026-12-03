import { motion } from 'motion/react'
import { site } from '../content/site'
import { skills } from '../content/skills'
import { Avatar } from './Avatar'
import { SectionTitle } from './SectionTitle'

export function About() {
  return (
    <section id="about" className="section">
      <SectionTitle>About</SectionTitle>
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2">
        <div className="flex flex-col items-center">
          <Avatar />
          <div className="mt-10 space-y-4 text-lg leading-relaxed text-muted">
            {site.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <ul aria-label="Skills" className="grid grid-cols-3 gap-4 sm:grid-cols-4">
          {skills.map((skill, index) => (
            <motion.li
              key={skill.name}
              className="skill-tile"
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <skill.icon aria-hidden className="size-8 text-white" />
              <span>{skill.name}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
