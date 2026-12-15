import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { buildWalkthroughMailto, CONTACT_EMAIL, validateContact } from './contact'
import { LandingPage } from './LandingPage'

function renderLanding(onMailto = vi.fn()) {
  render(
    <MemoryRouter>
      <LandingPage onMailto={onMailto} />
    </MemoryRouter>,
  )
  return { onMailto }
}

describe('LandingPage', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('sends public website sign-in and signup links to the app domain', () => {
    vi.stubGlobal('location', new URL('https://usesayar.com'))
    renderLanding()

    screen.getAllByRole('link', { name: /sign in/i }).forEach((link) =>
      expect(link).toHaveAttribute('href', 'https://app.usesayar.com/login'),
    )
    screen.getAllByRole('link', { name: /get started free|create an account/i }).forEach((link) =>
      expect(link).toHaveAttribute('href', 'https://app.usesayar.com/signup'),
    )
  })

  it('links every start CTA to the separate app even on a preview hostname', () => {
    renderLanding()

    const startLinks = screen.getAllByRole('link', { name: /get started free/i })
    expect(startLinks.length).toBeGreaterThanOrEqual(2)
    startLinks.forEach((link) => expect(link).toHaveAttribute('href', 'https://app.usesayar.com/signup'))

    const nav = screen.getByRole('navigation', { name: /main/i })
    expect(within(nav).getByRole('link', { name: /sign in/i })).toHaveAttribute('href', 'https://app.usesayar.com/login')
  })

  it('presents the seven product modules in the carousel', () => {
    renderLanding()

    const carousel = screen.getByRole('region', { name: /sayar modules/i })
    expect(within(carousel).getAllByRole('article')).toHaveLength(7)
    expect(within(carousel).getByRole('heading', { name: 'sayar Checkout' })).toBeInTheDocument()
  })

  it('opens the menu panel on small screens', async () => {
    const user = userEvent.setup()
    renderLanding()

    const toggle = screen.getByRole('button', { name: 'Menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveTextContent('Close')
  })

  it('validates the walkthrough form and focuses the first invalid field', async () => {
    const user = userEvent.setup()
    const { onMailto } = renderLanding()

    await user.click(screen.getByRole('button', { name: /book a walkthrough/i }))

    expect(onMailto).not.toHaveBeenCalled()
    expect(screen.getByText(/enter your name/i)).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toHaveFocus()
  })

  it('opens a prefilled email and shows the confirmation when the form is valid', async () => {
    const user = userEvent.setup()
    const { onMailto } = renderLanding()

    await user.type(screen.getByLabelText('Name'), 'Ada Obi')
    await user.type(screen.getByLabelText('Work email'), 'ada@shop.ng')
    await user.type(screen.getByLabelText('Business name'), 'Ada Foods')
    await user.selectOptions(screen.getByLabelText('Orders a month'), '51-300')
    await user.click(screen.getByRole('button', { name: /book a walkthrough/i }))

    expect(onMailto).toHaveBeenCalledTimes(1)
    const url = onMailto.mock.calls[0][0] as string
    expect(url.startsWith(`mailto:${CONTACT_EMAIL}?`)).toBe(true)
    expect(decodeURIComponent(url)).toContain('Business: Ada Foods')
    expect(screen.getByRole('status')).toHaveTextContent('ada@shop.ng')
  })
})

describe('validateContact', () => {
  it('requires name, email, business and volume', () => {
    expect(Object.keys(validateContact({ name: '', email: 'x', company: '', volume: '', tools: '' }))).toEqual([
      'name',
      'email',
      'company',
      'volume',
    ])
    expect(validateContact({ name: 'A', email: 'a@b.co', company: 'C', volume: '1-50', tools: '' })).toEqual({})
  })
})

describe('buildWalkthroughMailto', () => {
  it('includes optional tools only when given', () => {
    const base = { name: 'A', email: 'a@b.co', company: 'C', volume: '1-50', tools: '' }
    expect(decodeURIComponent(buildWalkthroughMailto(base))).not.toContain('What we use today')
    expect(decodeURIComponent(buildWalkthroughMailto({ ...base, tools: 'Shopify' }))).toContain(
      'What we use today: Shopify',
    )
  })
})
