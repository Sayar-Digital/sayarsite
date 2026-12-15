import { Route, Routes, Link } from 'react-router-dom'
import { LandingPage } from './pages/landing/LandingPage'
import { BlogIndexPage, BlogPostPage } from './pages/blog/BlogPages'
import { AppRedirect } from './components/AppRedirect'

export function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/blog" element={<BlogIndexPage />} />
      <Route path="/blog/:slug" element={<BlogPostPage />} />
      {['login', 'signup', 'forgot-password', 'reset-password', 'reset-temporary-password', 'privacy', 'terms'].map(path => (
        <Route key={path} path={`/${path}/*`} element={<AppRedirect />} />
      ))}
      <Route path="*" element={<main className="sl sl-section"><h1>Page not found</h1><Link to="/">Back to Sayar</Link></main>} />
    </Routes>
  )
}
