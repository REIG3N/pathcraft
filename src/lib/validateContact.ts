export interface ContactValues {
  name: string
  email: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const MESSAGE_MIN_LENGTH = 10
export const MESSAGE_MAX_LENGTH = 2000

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()

  if (!name) errors.name = 'Indiquez votre nom.'
  else if (name.length < 2) errors.name = 'Le nom doit faire au moins 2 caractères.'

  if (!email) errors.email = 'Indiquez votre adresse e-mail.'
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Cette adresse e-mail n’est pas valide.'

  if (!message) errors.message = 'Écrivez votre message.'
  else if (message.length < MESSAGE_MIN_LENGTH)
    errors.message = `Le message doit faire au moins ${MESSAGE_MIN_LENGTH} caractères.`
  else if (message.length > MESSAGE_MAX_LENGTH)
    errors.message = `Le message ne doit pas dépasser ${MESSAGE_MAX_LENGTH} caractères.`

  return errors
}

export function isValid(errors: ContactErrors): boolean {
  return Object.keys(errors).length === 0
}
