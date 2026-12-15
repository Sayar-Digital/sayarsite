// Walkthrough request form: validation and the prefilled email it opens.
// There is no backend for this form; submitting hands the request to the visitor's mail client.

export const CONTACT_EMAIL = 'hello@usesayar.com'
export type ContactForm = {
  name: string
  email: string
  company: string
  volume: string
  tools: string
}
export type ContactField = keyof ContactForm
export type ContactErrors = Partial<Record<ContactField, string>>

export const EMPTY_FORM: ContactForm = { name: '', email: '', company: '', volume: '', tools: '' }
export const REQUIRED_FIELDS: ContactField[] = ['name', 'email', 'company', 'volume']

export const VOLUME_OPTIONS = [
  { value: 'just-starting', label: 'Just starting' },
  { value: '1-50', label: '1–50' },
  { value: '51-300', label: '51–300' },
  { value: '300+', label: '300+' },
]

export function validateContact(form: ContactForm): ContactErrors {
  const errors: ContactErrors = {}
  if (!form.name.trim()) errors.name = 'Enter your name so we know who to ask for.'
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Enter a work email, like ada@yourcompany.com.'
  if (!form.company.trim()) errors.company = 'Enter the business name.'
  if (!form.volume) errors.volume = 'Choose roughly how many orders you take a month.'
  return errors
}

export function buildWalkthroughMailto(form: ContactForm): string {
  const volume = VOLUME_OPTIONS.find((option) => option.value === form.volume)?.label ?? form.volume
  const lines = [
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Business: ${form.company.trim()}`,
    `Orders a month: ${volume}`,
  ]
  if (form.tools.trim()) lines.push(`What we use today: ${form.tools.trim()}`)
  lines.push('', 'I would like a Sayar walkthrough.')
  const subject = `Walkthrough request: ${form.company.trim()}`
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}
