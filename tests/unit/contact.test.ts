import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  ContactNotConfiguredError,
  MIN_MESSAGE_LENGTH,
  submitToFormspree,
  validateContact,
} from '../../src/lib/contact'

const valid = { name: 'Ada', email: 'ada@example.com', message: 'Hello, I would like to talk.' }

describe('validateContact', () => {
  it('accepts valid values', () => {
    expect(validateContact(valid)).toEqual({})
  })

  it('treats whitespace-only fields as empty', () => {
    const errors = validateContact({ name: '   ', email: '  ', message: '   ' })
    expect(Object.keys(errors).sort()).toEqual(['email', 'message', 'name'])
  })

  it.each(['plainaddress', 'a@b', '@example.com', 'a b@example.com'])(
    'rejects the email "%s"',
    (email) => {
      expect(validateContact({ ...valid, email }).email).toBe('Enter a valid email address.')
    },
  )

  it(`requires at least ${MIN_MESSAGE_LENGTH} characters in the message`, () => {
    expect(validateContact({ ...valid, message: 'Too short' }).message).toBeDefined()
    expect(validateContact({ ...valid, message: 'Long enough' }).message).toBeUndefined()
  })
})

describe('submitToFormspree', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('refuses to send when no form ID is set', async () => {
    await expect(submitToFormspree(valid, '')).rejects.toBeInstanceOf(ContactNotConfiguredError)
  })

  it('posts the values as JSON to the Formspree form', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)

    await submitToFormspree(valid, 'abc123')

    expect(fetchMock).toHaveBeenCalledWith(
      'https://formspree.io/f/abc123',
      expect.objectContaining({ method: 'POST', body: JSON.stringify(valid) }),
    )
  })

  it('throws when Formspree returns an error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 500 })))
    await expect(submitToFormspree(valid, 'abc123')).rejects.toThrow('500')
  })
})
