import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ContactForm } from '../../src/components/ContactForm'
import { ContactNotConfiguredError } from '../../src/lib/contact'

async function fillForm(name: string, email: string, message: string) {
  const user = userEvent.setup()
  if (name) await user.type(screen.getByLabelText('Name'), name)
  if (email) await user.type(screen.getByLabelText('Email'), email)
  if (message) await user.type(screen.getByLabelText('Message'), message)
  await user.click(screen.getByRole('button', { name: 'Send message' }))
}

describe('ContactForm', () => {
  it('shows an error for each empty field and does not send', async () => {
    const onSubmit = vi.fn()
    render(<ContactForm onSubmit={onSubmit} />)

    await fillForm('', '', '')

    expect(screen.getByText('Enter your name.')).toBeInTheDocument()
    expect(screen.getByText('Enter your email.')).toBeInTheDocument()
    expect(screen.getByText(/write a message of at least/i)).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true')
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('rejects an invalid email address', async () => {
    const onSubmit = vi.fn()
    render(<ContactForm onSubmit={onSubmit} />)

    await fillForm('Ada', 'not-an-email', 'Hello, I would like to talk.')

    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('sends valid values and confirms', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(<ContactForm onSubmit={onSubmit} />)

    await fillForm('Ada', 'ada@example.com', 'Hello, I would like to talk.')

    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Ada',
      email: 'ada@example.com',
      message: 'Hello, I would like to talk.',
    })
    expect(await screen.findByText(/your message was sent/i)).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toHaveValue('')
  })

  it('explains when the form is not connected yet', async () => {
    const onSubmit = vi.fn().mockRejectedValue(new ContactNotConfiguredError())
    render(<ContactForm onSubmit={onSubmit} />)

    await fillForm('Ada', 'ada@example.com', 'Hello, I would like to talk.')

    expect(await screen.findByText(/not connected yet/i)).toBeInTheDocument()
  })

  it('tells the visitor when sending fails', async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error('network down'))
    render(<ContactForm onSubmit={onSubmit} />)

    await fillForm('Ada', 'ada@example.com', 'Hello, I would like to talk.')

    expect(await screen.findByText(/could not be sent/i)).toBeInTheDocument()
  })
})
