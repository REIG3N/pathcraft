import type { ContactValues } from './validateContact'

// Envoi AJAX vers Netlify Forms : le formulaire "contact" est déclaré dans index.html
export async function submitContact(values: ContactValues): Promise<void> {
  const body = new URLSearchParams({ 'form-name': 'contact', 'bot-field': '', ...values })
  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  })
  if (!response.ok) {
    throw new Error(`Envoi refusé (${response.status})`)
  }
}
