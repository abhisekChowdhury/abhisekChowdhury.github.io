import { site } from '../content/site'

export interface ContactValues {
  name: string
  email: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const MIN_MESSAGE_LENGTH = 10

// Returns an error message for each field that is not valid. An empty object means the form is valid.
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (values.name.trim() === '') errors.name = 'Enter your name.'
  if (values.email.trim() === '') errors.email = 'Enter your email.'
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (values.message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = `Write a message of at least ${MIN_MESSAGE_LENGTH} characters.`
  }
  return errors
}

export class ContactNotConfiguredError extends Error {
  constructor() {
    super('The contact form is not connected yet.')
    this.name = 'ContactNotConfiguredError'
  }
}

// Sends the message through Formspree, so the site needs no backend.
export async function submitToFormspree(
  values: ContactValues,
  formId: string = site.formspreeId,
): Promise<void> {
  if (!formId) throw new ContactNotConfiguredError()
  const response = await fetch(`https://formspree.io/f/${formId}`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  })
  if (!response.ok) throw new Error(`Formspree responded with ${response.status}`)
}
