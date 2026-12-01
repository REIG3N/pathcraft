import { useState, type FormEvent } from 'react'
import { submitContact } from '../lib/submitContact'
import {
  MESSAGE_MAX_LENGTH,
  isValid,
  validateContact,
  type ContactValues,
} from '../lib/validateContact'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const emptyValues: ContactValues = { name: '', email: '', message: '' }

const fieldClass =
  'w-full rounded-lg border border-line bg-bg px-3 py-2 text-fg placeholder:text-muted focus:border-accent focus:outline-none aria-[invalid=true]:border-danger'

function ContactForm() {
  const [values, setValues] = useState<ContactValues>(emptyValues)
  const [touched, setTouched] = useState<Partial<Record<keyof ContactValues, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')

  // Validation en temps réel : recalculée à chaque frappe, affichée une fois le champ quitté
  const errors = validateContact(values)
  const showError = (field: keyof ContactValues) => (touched[field] ? errors[field] : undefined)

  function update(field: keyof ContactValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    if (status === 'sent' || status === 'error') setStatus('idle')
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setTouched({ name: true, email: true, message: true })
    if (!isValid(errors)) return
    setStatus('sending')
    try {
      await submitContact({
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      })
      setStatus('sent')
      setValues(emptyValues)
      setTouched({})
    } catch {
      setStatus('error')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-4"
      aria-describedby="contact-status"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {(['name', 'email'] as const).map((field) => (
          <div key={field} className="grid gap-1">
            <label htmlFor={`contact-${field}`} className="text-sm text-muted">
              {field === 'name' ? 'Nom' : 'E-mail'}
            </label>
            <input
              id={`contact-${field}`}
              name={field}
              type={field === 'email' ? 'email' : 'text'}
              autoComplete={field === 'email' ? 'email' : 'name'}
              value={values[field]}
              onChange={(event) => update(field, event.target.value)}
              onBlur={() => setTouched((current) => ({ ...current, [field]: true }))}
              aria-invalid={Boolean(showError(field))}
              aria-describedby={showError(field) ? `contact-${field}-error` : undefined}
              className={fieldClass}
            />
            {showError(field) && (
              <p id={`contact-${field}-error`} className="text-sm text-danger">
                {showError(field)}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-1">
        <label htmlFor="contact-message" className="flex justify-between text-sm text-muted">
          <span>Message</span>
          <span aria-hidden="true" className="mono text-xs">
            {values.message.trim().length}/{MESSAGE_MAX_LENGTH}
          </span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) => update('message', event.target.value)}
          onBlur={() => setTouched((current) => ({ ...current, message: true }))}
          aria-invalid={Boolean(showError('message'))}
          aria-describedby={showError('message') ? 'contact-message-error' : undefined}
          className={`${fieldClass} resize-y`}
        />
        {showError('message') && (
          <p id="contact-message-error" className="text-sm text-danger">
            {showError('message')}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="h-11 rounded-lg bg-fg px-5 text-bg transition-opacity hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
        >
          {status === 'sending' ? 'Envoi…' : 'Envoyer'}
        </button>
        <p id="contact-status" role="status" className="text-sm">
          {status === 'sent' && (
            <span className="text-accent">
              Message envoyé, merci. Je réponds sous quelques jours.
            </span>
          )}
          {status === 'error' && (
            <span className="text-danger">
              L’envoi a échoué. Réessayez ou écrivez-moi directement par e-mail.
            </span>
          )}
        </p>
      </div>
    </form>
  )
}

export default ContactForm
