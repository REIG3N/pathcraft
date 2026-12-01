import { MESSAGE_MAX_LENGTH, isValid, validateContact } from './validateContact'

const valid = {
  name: 'Claire',
  email: 'claire@example.com',
  message: 'Bonjour, une question sur CVBoxing.',
}

describe('validateContact', () => {
  it('accepts a complete form', () => {
    expect(isValid(validateContact(valid))).toBe(true)
  })

  it('requires every field', () => {
    const errors = validateContact({ name: ' ', email: '', message: '' })
    expect(Object.keys(errors)).toEqual(['name', 'email', 'message'])
  })

  it('rejects a malformed email', () => {
    expect(validateContact({ ...valid, email: 'claire@example' }).email).toMatch(/pas valide/)
  })

  it('checks the message length', () => {
    expect(validateContact({ ...valid, message: 'court' }).message).toMatch(/au moins/)
    expect(
      validateContact({ ...valid, message: 'a'.repeat(MESSAGE_MAX_LENGTH + 1) }).message,
    ).toMatch(/dépasser/)
  })
})
