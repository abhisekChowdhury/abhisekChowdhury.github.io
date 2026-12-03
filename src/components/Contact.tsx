import { ContactForm } from './ContactForm'
import { SectionTitle } from './SectionTitle'

export function Contact() {
  return (
    <section id="contact" className="section">
      <SectionTitle>Contact</SectionTitle>
      <div className="mx-auto max-w-xl px-6">
        <p className="text-lg text-white">
          Have a question or want to work together? Leave your details and I will get back to you.
        </p>
        <ContactForm />
      </div>
    </section>
  )
}
