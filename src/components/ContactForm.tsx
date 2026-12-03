import { useState, type ChangeEvent, type FormEvent } from 'react'
import {
  ContactNotConfiguredError,
  submitToFormspree,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from '../lib/contact'

type Status = 'idle' | 'sending' | 'sent' | 'not-configured' | 'failed'

const EMPTY: ContactValues = { name: '', email: '', message: '' }

interface ContactFormProps {
  // Injected in tests. Defaults to sending through Formspree.
  onSubmit?: (values: ContactValues) => Promise<void>
}

export function ContactForm({ onSubmit = submitToFormspree }: ContactFormProps) {
  const [values, setValues] = useState<ContactValues>(EMPTY)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    // Clear a field's error as soon as the visitor edits it.
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setStatus('sending')
    try {
      await onSubmit(values)
      setStatus('sent')
      setValues(EMPTY)
    } catch (error) {
      setStatus(error instanceof ContactNotConfiguredError ? 'not-configured' : 'failed')
    }
  }

  const fieldProps = (name: keyof ContactValues) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  })

  const errorText = (name: keyof ContactValues) =>
    errors[name] && (
      <p id={`contact-${name}-error`} className="mt-1 text-sm text-accent">
        {errors[name]}
      </p>
    )

  return (
    <form noValidate onSubmit={handleSubmit} className="mt-10 space-y-3" aria-label="Contact form">
      <div>
        <label htmlFor="contact-name" className="sr-only">
          Name
        </label>
        <input
          {...fieldProps('name')}
          type="text"
          autoComplete="name"
          placeholder="Name"
          className="field"
        />
        {errorText('name')}
      </div>
      <div>
        <label htmlFor="contact-email" className="sr-only">
          Email
        </label>
        <input
          {...fieldProps('email')}
          type="email"
          autoComplete="email"
          placeholder="Email"
          className="field"
        />
        {errorText('email')}
      </div>
      <div>
        <label htmlFor="contact-message" className="sr-only">
          Message
        </label>
        <textarea
          {...fieldProps('message')}
          rows={6}
          placeholder="Message"
          className="field resize-y"
        />
        {errorText('message')}
      </div>

      {/* Hidden field that only bots fill in. Formspree drops those messages. */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <div className="flex justify-end pt-2">
        <button type="submit" className="btn-outline" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>

      <p role="status" className="min-h-6 text-sm text-muted">
        {status === 'sent' && 'Thanks, your message was sent. I will get back to you soon.'}
        {status === 'not-configured' &&
          'The contact form is not connected yet. Please reach me on LinkedIn for now.'}
        {status === 'failed' &&
          'Your message could not be sent. Try again, or reach me on LinkedIn.'}
      </p>
    </form>
  )
}
