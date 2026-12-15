import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { App } from './App'

function renderAt(path: string) {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
}

afterEach(() => vi.unstubAllGlobals())

describe('standalone public routing', () => {
  it('renders the website without any app session request', () => {
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    renderAt('/')
    expect(screen.getByRole('heading', { level: 1, name: /Sell on WhatsApp/i })).toBeInTheDocument()
    expect(fetch).not.toHaveBeenCalled()
  })

  it.each(['/login?next=%2Fdashboard#continue', '/signup', '/privacy', '/terms', '/reset-password?token=test'])('preserves app-owned links: %s', (path) => {
    const replace = vi.fn()
    vi.stubGlobal('location', { replace })
    renderAt(path)
    expect(replace).toHaveBeenCalledWith(`https://app.usesayar.com${path}`)
  })

  it('offers a useful missing-page fallback', () => {
    renderAt('/not-a-real-page')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to Sayar' })).toHaveAttribute('href', '/')
  })
})
