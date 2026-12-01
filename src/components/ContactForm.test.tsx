import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactForm from './ContactForm'

describe('ContactForm', () => {
  afterEach(() => vi.restoreAllMocks())

  it('shows errors and sends nothing when the form is empty', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch')
    render(<ContactForm />)
    await userEvent.click(screen.getByRole('button', { name: 'Envoyer' }))
    expect(screen.getByText('Indiquez votre nom.')).toBeInTheDocument()
    expect(screen.getByLabelText('E-mail')).toHaveAttribute('aria-invalid', 'true')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('shows an error only after leaving the field', async () => {
    render(<ContactForm />)
    const email = screen.getByLabelText('E-mail')
    await userEvent.type(email, 'pas-un-mail')
    expect(screen.queryByText(/pas valide/)).not.toBeInTheDocument()
    await userEvent.tab()
    expect(screen.getByText(/pas valide/)).toBeInTheDocument()
  })

  it('posts to Netlify and confirms', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(''))
    render(<ContactForm />)
    await userEvent.type(screen.getByLabelText('Nom'), 'Claire')
    await userEvent.type(screen.getByLabelText('E-mail'), 'claire@example.com')
    await userEvent.type(screen.getByLabelText(/Message/), 'Bonjour, une question sur CVBoxing.')
    await userEvent.click(screen.getByRole('button', { name: 'Envoyer' }))
    expect(await screen.findByText(/Message envoyé/)).toBeInTheDocument()
    expect(String(fetchMock.mock.calls[0][1]?.body)).toContain('form-name=contact')
  })
})
