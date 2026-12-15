import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { BlogIndexPage, BlogPostPage } from './BlogPages'
import { POSTS } from './posts'

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('Blog', () => {
  it('lists every post with a link to its page', () => {
    renderAt('/blog')
    expect(screen.getByRole('heading', { level: 1, name: 'Blog' })).toBeInTheDocument()
    POSTS.forEach((post) => {
      const heading = screen.getByRole('heading', { level: 2, name: post.title })
      expect(heading.closest('a')).toHaveAttribute('href', `/blog/${post.slug}`)
    })
  })

  it('renders a post with its headings and opens sources in a new tab', () => {
    renderAt('/blog/fake-alerts-and-the-screenshot-problem')
    expect(screen.getByRole('heading', { level: 1, name: 'Fake alerts and the screenshot problem' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'What you can do today' })).toBeInTheDocument()
    const source = screen.getAllByRole('link', { name: 'ThisDay' })[0]
    expect(source).toHaveAttribute('target', '_blank')
    expect(source).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('shows a friendly message for an unknown post', () => {
    renderAt('/blog/not-a-real-post')
    expect(screen.getByRole('heading', { name: /couldn’t find that post/i })).toBeInTheDocument()
  })
})
