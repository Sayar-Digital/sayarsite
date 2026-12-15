import { APP_ORIGIN } from '../../config'
import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import '../../styles/landing.css'
import '../../styles/blog.css'

// Shares the landing page's nav, footer and type so the blog reads as part of usesayar.com.

const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Syne:wght@800&family=Archivo:wght@600;700&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap'
const FONTS_LINK_ID = 'sayar-landing-fonts'

export function BlogLayout({ children }: { children: ReactNode }) {
  const appOrigin = APP_ORIGIN
  const signupPath = `${appOrigin}/signup`
  const loginPath = `${appOrigin}/login`
  const [menuOpen, setMenuOpen] = useState(false)
  const year = new Date().getFullYear()

  useEffect(() => {
    if (document.getElementById(FONTS_LINK_ID)) return
    const link = document.createElement('link')
    link.id = FONTS_LINK_ID
    link.rel = 'stylesheet'
    link.href = FONTS_HREF
    document.head.appendChild(link)
  }, [])

  return (
    <div className="sl sb">
      <nav aria-label="Main" className="sl-nav">
        <div className="sl-wrap sl-nav-inner">
          <Link to="/" className="sl-wordmark">
            sayar
          </Link>
          <div className="sl-nav-links">
            <a href="/#modules" className="sl-nav-link">
              Product
            </a>
            <a href="/#pricing" className="sl-nav-link">
              Pricing
            </a>
            <Link to="/blog" className="sl-nav-link" aria-current="page">
              Blog
            </Link>
            <a href="/#contact" className="sl-nav-link">
              Contact
            </a>
            <a href={loginPath} className="sl-nav-link">
              Sign in
            </a>
          </div>
          <button
            type="button"
            className="sl-nav-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="sb-nav-panel"
            aria-label="Menu"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
        {menuOpen ? (
          <div id="sb-nav-panel" className="sl-nav-panel">
            <a href="/#modules">Product</a>
            <a href="/#pricing">Pricing</a>
            <Link to="/blog" onClick={() => setMenuOpen(false)}>
              Blog
            </Link>
            <a href="/#contact">Contact</a>
            <a href={loginPath}>Sign in</a>
          </div>
        ) : null}
      </nav>

      <main className="sb-main">{children}</main>

      <footer className="sl-footer">
        <div className="sl-wrap sl-footer-inner">
          <div className="sl-footer-mark">sayar</div>
          <div className="sl-footer-cols">
            <div className="sl-footer-col">
              <div className="sl-eyebrow">Company</div>
              <a href="/">Home</a>
              <Link to="/blog">Blog</Link>
              <a href="/#contact">Contact</a>
            </div>
            <div className="sl-footer-col">
              <div className="sl-eyebrow">Get started</div>
              <a href={signupPath}>Create an account</a>
              <a href={loginPath}>Sign in</a>
            </div>
          </div>
          <div className="sl-footer-base">
            <span>© {year} Sayar</span>
            <span>Built in Lagos</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
