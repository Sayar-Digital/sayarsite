import { APP_ORIGIN } from '../../config'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { Link } from 'react-router-dom'
import {
  buildWalkthroughMailto,
  CONTACT_EMAIL,
  EMPTY_FORM,
  REQUIRED_FIELDS,
  VOLUME_OPTIONS,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactForm,
} from './contact'
import '../../styles/landing.css'

// Implements doc/design-handoff/sayar-landing ("Sayar Landing.dc.html"). Layout, type and
// motion follow the design; module copy and mock UIs describe what the merchant app ships today.

const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Syne:wght@800&family=Archivo:wght@600;700&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap'
const FONTS_LINK_ID = 'sayar-landing-fonts'

const NAV_OFFSET = 64

function openMailClient(url: string) {
  window.location.href = url
}

type Module = {
  name: string
  tagline: string
  points: string[]
  mock: ReactNode
}

function Row({ cols, children }: { cols: string; children: ReactNode }) {
  return (
    <div className="sl-mock-row" style={{ gridTemplateColumns: cols }}>
      {children}
    </div>
  )
}

const FUNNEL = [
  { label: 'Started checkout', count: 64 },
  { label: 'Entered details', count: 51 },
  { label: 'Selected fulfillment', count: 46 },
  { label: 'Address/zone completed', count: 41 },
  { label: 'Paid', count: 37 },
]

const MODULES: Module[] = [
  {
    name: 'sayar Dashboard',
    tagline: 'See the day at a glance.',
    points: [
      'Orders, sales and customer totals',
      'Sales chart, best seller and recent orders',
      'Checkout funnel for the last 7 days',
      'Onboarding checklist until you go live',
    ],
    mock: (
      <>
        <div className="sl-mock-head">
          <span>Dashboard · Checkout funnel (7d)</span>
          <span>Last 7 days</span>
        </div>
        <div className="sl-funnel">
          {FUNNEL.map((step) => (
            <div key={step.label} className="sl-funnel-row">
              <span>{step.label}</span>
              <div className="sl-funnel-bar" aria-hidden="true">
                <span style={{ width: `${Math.round((step.count / FUNNEL[0].count) * 100)}%` }} />
              </div>
              <span>{step.count}</span>
            </div>
          ))}
        </div>
        <div className="sl-mock-foot">
          <span>Top drop-off</span>
          <span className="sl-accent">Entered details</span>
        </div>
      </>
    ),
  },
  {
    name: 'sayar Inventory',
    tagline: 'One product list for every channel.',
    points: [
      'Products, variants and images',
      'Bulk import from CSV',
      'Publishing to your Meta catalogue',
      'Shopify catalogue and stock sync',
    ],
    mock: (
      <>
        <div className="sl-mock-head">
          <span>Inventory · Products</span>
          <span>148 products</span>
        </div>
        <div className="sl-products">
          {[
            ['Peak milk 400g', '3 variants · 84 in stock'],
            ['Golden Penny 5kg', '1 variant · 19 in stock'],
            ['Indomie 40pk', '2 variants · 0 in stock'],
          ].map(([name, meta]) => (
            <div key={name} className="sl-product">
              <div className="sl-product-img" />
              <div className="sl-product-name">{name}</div>
              <div>{meta}</div>
            </div>
          ))}
        </div>
        <div className="sl-mock-split">
          <span>Meta catalogue</span>
          <span className="sl-accent">Published 09:14</span>
        </div>
        <div className="sl-mock-split">
          <span>Shopify</span>
          <span className="sl-accent">Synced 09:15</span>
        </div>
      </>
    ),
  },
  {
    name: 'sayar Storefront',
    tagline: 'Your catalogue, inside the chat.',
    points: [
      'Customers browse and search your products in WhatsApp',
      'Carts come straight from your Meta catalogue',
      'Stock is checked before checkout starts',
      'Order and payment updates by message',
    ],
    mock: (
      <>
        <div className="sl-mock-head">
          <span>WhatsApp · Customer chat</span>
          <span>+234 ··· 4471</span>
        </div>
        <div className="sl-bubble sl-bubble-in">peak milk</div>
        <div className="sl-bubble sl-bubble-out">3 products match “peak milk”. Tap View items to add them to your cart.</div>
        <div className="sl-bubble sl-bubble-in">Cart · 6 items · ₦14,400</div>
        <div className="sl-mock-callout">
          <span>Checkout started · details form sent</span>
          <span className="sl-accent">Started</span>
        </div>
      </>
    ),
  },
  {
    name: 'sayar Checkout',
    tagline: 'Checkout without leaving WhatsApp.',
    points: [
      'A WhatsApp Flow collects name and phone',
      'Delivery or pickup, chosen by the customer',
      'Address and delivery zone, or a pickup location',
      'Stock is held while the customer pays',
    ],
    mock: (
      <>
        <div className="sl-mock-head">
          <span>Checkout · WhatsApp Flow</span>
          <span>Summary</span>
        </div>
        <div className="sl-chips">
          <div className="sl-chip is-on">Delivery</div>
          <div className="sl-chip">Pickup</div>
        </div>
        <div className="sl-mock-split">
          <span>Customer</span>
          <span>Chioma N.</span>
        </div>
        <div className="sl-mock-split">
          <span>Zone</span>
          <span>Lekki · ₦2,500</span>
        </div>
        <div className="sl-mock-split">
          <span>Total</span>
          <span>₦16,900</span>
        </div>
        <div className="sl-mock-callout">
          <span>6 × Peak milk 400g reserved</span>
          <span className="sl-accent">Payment pending</span>
        </div>
      </>
    ),
  },
  {
    name: 'sayar Payments',
    tagline: 'Get paid through Paystack.',
    points: [
      'A Paystack payment link, sent in the chat',
      'Settlement to your Paystack sub-account',
      'Or connect your own Paystack keys',
      'Orders are created the moment payment lands',
    ],
    mock: (
      <>
        <div className="sl-mock-head">
          <span>Payments · Paystack</span>
          <span>Today</span>
        </div>
        <div className="sl-mock-cols" style={{ gridTemplateColumns: '1.6fr 1fr 1fr' }}>
          <span>Order</span>
          <span>Amount</span>
          <span>Status</span>
        </div>
        <Row cols="1.6fr 1fr 1fr">
          <span>ORD-20261022-3F9A1</span>
          <span>₦16,900</span>
          <span className="sl-accent">Paid</span>
        </Row>
        <Row cols="1.6fr 1fr 1fr">
          <span>ORD-20261022-B7C02</span>
          <span>₦8,250</span>
          <span className="sl-accent">Paid</span>
        </Row>
        <Row cols="1.6fr 1fr 1fr">
          <span>ORD-20261022-41DE8</span>
          <span>₦31,000</span>
          <span>Refunded</span>
        </Row>
        <div className="sl-mock-foot">
          <span>Settlement</span>
          <span>Paystack sub-account</span>
        </div>
      </>
    ),
  },
  {
    name: 'sayar Orders',
    tagline: 'Every paid order in one queue.',
    points: [
      'Paid, refunded, cancelled and failed views',
      'Fulfilment from processing to delivered or picked up',
      'Delivery zones, pickup locations and Shipbubble shipping',
      'Customers with their full order history',
    ],
    mock: (
      <>
        <div className="sl-mock-head">
          <span>Orders · Paid</span>
          <span>12 to fulfil</span>
        </div>
        <Row cols="1.6fr 1.2fr 1fr">
          <span>ORD-20261022-3F9A1</span>
          <span>Delivery · Lekki</span>
          <span className="sl-accent">Processing</span>
        </Row>
        <Row cols="1.6fr 1.2fr 1fr">
          <span>ORD-20261022-B7C02</span>
          <span>Pickup · Yaba</span>
          <span className="sl-accent">Ready for pickup</span>
        </Row>
        <Row cols="1.6fr 1.2fr 1fr">
          <span>ORD-20261021-9A3F0</span>
          <span>Delivery · Ikeja</span>
          <span>Shipped</span>
        </Row>
        <Row cols="1.6fr 1.2fr 1fr">
          <span>ORD-20261021-C1E77</span>
          <span>Delivery · Surulere</span>
          <span>Delivered</span>
        </Row>
      </>
    ),
  },
  {
    name: 'sayar Team',
    tagline: 'Run it with your staff.',
    points: [
      'Admin and staff roles',
      'Invite staff with a temporary password',
      'Business, payment and fulfilment settings',
      'Notifications for new orders and issues',
    ],
    mock: (
      <>
        <div className="sl-mock-head">
          <span>Staff</span>
          <span>3 members</span>
        </div>
        <Row cols="2fr 1fr 1fr">
          <span>Adaeze O.</span>
          <span>Admin</span>
          <span className="sl-accent">Active</span>
        </Row>
        <Row cols="2fr 1fr 1fr">
          <span>Tunde A.</span>
          <span>Staff</span>
          <span className="sl-accent">Active</span>
        </Row>
        <Row cols="2fr 1fr 1fr">
          <span>Hauwa B.</span>
          <span>Staff</span>
          <span>Invited</span>
        </Row>
        <div className="sl-mock-foot">
          <span>Staff see orders, customers and inventory. Settings stay with admins.</span>
        </div>
      </>
    ),
  },
]

const MODULE_COUNT = MODULES.length
const pad2 = (n: number) => String(n).padStart(2, '0')

function usePrefersReducedMotion() {
  const [reduced] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  )
  return reduced
}

type LandingPageProps = {
  /** Opens the visitor's mail client; replaceable in tests. */
  onMailto?: (url: string) => void
}

export function LandingPage({ onMailto = openMailClient }: LandingPageProps) {
  const appOrigin = APP_ORIGIN
  const signupPath = `${appOrigin}/signup`
  const loginPath = `${appOrigin}/login`
  const reduced = usePrefersReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{ x: number; sl: number; vx: number; lx: number; lt: number } | null>(null)
  const lockUntilRef = useRef(0)
  const snapTimerRef = useRef<number | undefined>(undefined)
  const rafRef = useRef<number | undefined>(undefined)

  const [menuOpen, setMenuOpen] = useState(false)
  const [par, setPar] = useState(0)
  const [slide, setSlide] = useState(0)
  const [form, setForm] = useState<ContactForm>(EMPTY_FORM)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [sent, setSent] = useState(false)

  // Fonts are only needed here, so load them on demand instead of for the whole app.
  useEffect(() => {
    if (document.getElementById(FONTS_LINK_ID)) return
    const link = document.createElement('link')
    link.id = FONTS_LINK_ID
    link.rel = 'stylesheet'
    link.href = FONTS_HREF
    document.head.appendChild(link)
  }, [])

  useEffect(() => {
    const previous = document.title
    document.title = 'Sayar — Sell on WhatsApp'
    return () => {
      document.title = previous
    }
  }, [])

  // Hero parallax: the console drifts up to 26px as the page scrolls.
  useEffect(() => {
    if (reduced) return
    const onScroll = () => setPar(Math.max(-26, Math.min(0, -window.scrollY * 0.06)))
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reduced])

  // Reveal: children of [data-reveal] fade up once their block enters the viewport.
  useEffect(() => {
    const root = rootRef.current
    if (!root || reduced || !('IntersectionObserver' in window)) return
    const blocks = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    blocks.forEach((block) => {
      Array.from(block.children).forEach((child, i) => {
        ;(child as HTMLElement).style.setProperty('--sl-delay', `${i * 60}ms`)
      })
      block.classList.add('sl-reveal-armed')
    })
    const pending = new Set(blocks)
    const show = (block: HTMLElement) => {
      block.classList.add('is-shown')
      pending.delete(block)
      observer.unobserve(block)
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && show(entry.target as HTMLElement)),
      { threshold: 0.15, rootMargin: '0px 0px -5% 0px' },
    )
    blocks.forEach((block) => observer.observe(block))
    const checkVisible = () => {
      const h = window.innerHeight || 800
      pending.forEach((block) => {
        const r = block.getBoundingClientRect()
        if (r.top < h * 0.95 && r.bottom > 0) show(block)
      })
    }
    window.addEventListener('scroll', checkVisible, { passive: true })
    window.addEventListener('resize', checkVisible)
    const frame = requestAnimationFrame(() => requestAnimationFrame(checkVisible))
    // Never leave content hidden if the observer does not fire (e.g. in a preview frame).
    const fallback = window.setTimeout(() => {
      if (pending.size === blocks.length) pending.forEach(show)
    }, 1500)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      clearTimeout(fallback)
      window.removeEventListener('scroll', checkVisible)
      window.removeEventListener('resize', checkVisible)
      blocks.forEach((block) => block.classList.remove('sl-reveal-armed', 'is-shown'))
    }
  }, [reduced])

  useEffect(
    () => () => {
      clearTimeout(snapTimerRef.current)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    },
    [],
  )

  const go = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const href = event.currentTarget.getAttribute('href')
      if (!href || href[0] !== '#') return
      event.preventDefault()
      setMenuOpen(false)
      const top =
        href === '#top'
          ? 0
          : (() => {
              const target = document.getElementById(href.slice(1))
              return target ? target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET : null
            })()
      if (top === null) return
      window.scrollTo?.({ top, behavior: reduced ? 'auto' : 'smooth' })
    },
    [reduced],
  )

  const cardWidth = () => {
    const first = trackRef.current?.firstElementChild as HTMLElement | null
    return first ? first.offsetWidth + 24 : 1
  }

  const goSlide = (index: number, animate: boolean) => {
    const track = trackRef.current
    if (!track) return
    const i = Math.max(0, Math.min(MODULE_COUNT - 1, index))
    const to = i * cardWidth()
    setSlide(i)
    clearTimeout(snapTimerRef.current)
    // Snap fights incremental scrolling; CSS supplies the easing, the assignment the position.
    track.style.scrollSnapType = 'none'
    track.style.scrollBehavior = reduced || !animate ? 'auto' : 'smooth'
    track.scrollLeft = to
    lockUntilRef.current = performance.now() + 500
    snapTimerRef.current = window.setTimeout(() => {
      const el = trackRef.current
      if (!el) return
      el.style.scrollBehavior = 'auto'
      el.scrollLeft = to
      el.style.scrollSnapType = 'x mandatory'
    }, 500)
  }

  const onTrackKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = {
      ArrowRight: slide + 1,
      ArrowLeft: slide - 1,
      Home: 0,
      End: MODULE_COUNT - 1,
    }
    if (!(event.key in moves)) return
    event.preventDefault()
    goSlide(moves[event.key], false)
  }

  const onTrackScroll = () => {
    if (dragRef.current || performance.now() < lockUntilRef.current) return
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      const track = trackRef.current
      if (!track) return
      const i = Math.max(0, Math.min(MODULE_COUNT - 1, Math.round(track.scrollLeft / cardWidth())))
      setSlide((current) => (current === i ? current : i))
    })
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return
    const track = trackRef.current
    if (!track) return
    dragRef.current = { x: event.clientX, sl: track.scrollLeft, vx: 0, lx: event.clientX, lt: performance.now() }
    track.style.scrollSnapType = 'none'
    track.setPointerCapture?.(event.pointerId)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    const track = trackRef.current
    if (!drag || !track) return
    track.scrollLeft = drag.sl - (event.clientX - drag.x)
    const now = performance.now()
    drag.vx = (event.clientX - drag.lx) / Math.max(1, now - drag.lt)
    drag.lx = event.clientX
    drag.lt = now
  }

  const onPointerUp = () => {
    const drag = dragRef.current
    const track = trackRef.current
    if (!drag || !track) return
    dragRef.current = null
    goSlide(Math.round((track.scrollLeft - drag.vx * 220) / cardWidth()), true)
  }

  const onFieldChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const name = event.target.name as ContactField
    const { value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const onFieldBlur = (event: FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const name = event.target.name as ContactField
    if (!REQUIRED_FIELDS.includes(name)) return
    const message = validateContact(form)[name]
    setErrors((current) => ({ ...current, [name]: message }))
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validateContact(form)
    const firstInvalid = REQUIRED_FIELDS.find((field) => found[field])
    if (firstInvalid) {
      setErrors(found)
      document.getElementById(`sl-f-${firstInvalid}`)?.focus()
      return
    }
    onMailto(buildWalkthroughMailto(form))
    setSent(true)
  }

  const fieldError = (field: ContactField) =>
    errors[field] ? (
      <div id={`sl-f-${field}-error`} role="alert" className="sl-field-error">
        {errors[field]}
      </div>
    ) : null

  const fieldA11y = (field: ContactField) => ({
    id: `sl-f-${field}`,
    name: field,
    value: form[field],
    onChange: onFieldChange,
    onBlur: onFieldBlur,
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `sl-f-${field}-error` : undefined,
  })

  const year = new Date().getFullYear()

  return (
    <div id="top" ref={rootRef} className="sl">
      <nav aria-label="Main" className="sl-nav">
        <div className="sl-wrap sl-nav-inner">
          <a href="#top" onClick={go} className="sl-wordmark">
            sayar
          </a>
          <div className="sl-nav-links">
            <a href="#modules" onClick={go} className="sl-nav-link">
              Product
            </a>
            <a href="#pricing" onClick={go} className="sl-nav-link">
              Pricing
            </a>
            <Link to="/blog" className="sl-nav-link">
              Blog
            </Link>
            <a href="#contact" onClick={go} className="sl-nav-link">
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
            aria-controls="sl-nav-panel"
            aria-label="Menu"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
        {menuOpen ? (
          <div id="sl-nav-panel" className="sl-nav-panel">
            <a href="#modules" onClick={go}>
              Product
            </a>
            <a href="#pricing" onClick={go}>
              Pricing
            </a>
            <Link to="/blog">Blog</Link>
            <a href="#contact" onClick={go}>
              Contact
            </a>
            <a href={loginPath}>Sign in</a>
          </div>
        ) : null}
      </nav>

      <main>
        <section className="sl-hero" aria-labelledby="sl-hero-title">
          <div className="sl-wrap" style={{ position: 'relative' }}>
            <div data-reveal="1">
              <div className="sl-hero-copy">
                <h1 id="sl-hero-title">
                  Sell on WhatsApp.
                  <br />
                  Count it once.
                </h1>
                <p className="sl-hero-sub">
                  Sayar keeps your catalogue, stock, checkout, Paystack payments and orders in one system, and
                  lets customers buy without leaving the chat.
                </p>
                <div className="sl-hero-ctas">
                  <a href={signupPath} className="sl-btn sl-btn-lg sl-btn-white">
                    Get started free
                  </a>
                  <a href="#contact" onClick={go} className="sl-btn sl-btn-lg sl-btn-ghost">
                    Book a walkthrough
                  </a>
                </div>
              </div>
            </div>

            {/* One motif, three sizes: in the flow, so text can never cross it. */}
            <div aria-hidden="true" className="sl-motif">
              <div className="sl-disc sl-disc-1" style={{ transform: `translateY(${(par * 1.3).toFixed(1)}px)` }} />
              <div className="sl-disc sl-disc-2" style={{ transform: `translateY(${(par * 2.6).toFixed(1)}px)` }} />
              <div className="sl-disc sl-disc-3" style={{ transform: `translateY(${(par * 2.6).toFixed(1)}px)` }} />
            </div>
          </div>
        </section>

        <section className="sl-console-band" aria-label="Sayar dashboard preview">
          <div className="sl-wrap">
            <div className="sl-console-shift" style={{ transform: `translateY(${par}px)` }}>
              <div className="sl-console" role="img" aria-label="The Sayar dashboard: orders, sales and customers for the last 7 days, and recent orders">
                <div className="sl-console-side" aria-hidden="true">
                  <div className="sl-console-mark">sayar</div>
                  <div className="is-active">Dashboard</div>
                  <div>Customers</div>
                  <div>Inventory</div>
                  <div>Orders</div>
                  <div>Staff</div>
                  <div>Settings</div>
                </div>
                <div className="sl-console-main" aria-hidden="true">
                  <div className="sl-console-title">
                    <div>Dashboard</div>
                    <div className="sl-label sl-accent">Last 7 days · WhatsApp + Shopify</div>
                  </div>
                  <div className="sl-stats">
                    <div className="sl-stat">
                      <div className="sl-label">Orders</div>
                      <div className="sl-stat-value">37</div>
                    </div>
                    <div className="sl-stat">
                      <div className="sl-label">Sales</div>
                      <div className="sl-stat-value">₦612,400</div>
                    </div>
                    <div className="sl-stat">
                      <div className="sl-label">Customers</div>
                      <div className="sl-stat-value">29</div>
                    </div>
                  </div>
                  <div className="sl-table">
                    <div className="sl-table-row sl-table-head sl-label" style={{ gridTemplateColumns: '1.6fr 1fr 1fr' }}>
                      <span>Recent orders</span>
                      <span>Customer</span>
                      <span>Status</span>
                    </div>
                    {[
                      ['ORD-20261022-3F9A1', 'Chioma N.', 'Paid', true],
                      ['ORD-20261022-B7C02', 'Emeka U.', 'Paid', true],
                      ['ORD-20261021-9A3F0', 'Bisi A.', 'Shipped', false],
                      ['ORD-20261021-C1E77', 'Kunle O.', 'Delivered', false],
                    ].map(([order, customer, status, accent]) => (
                      <div key={order as string} className="sl-table-row" style={{ gridTemplateColumns: '1.6fr 1fr 1fr' }}>
                        <span>{order}</span>
                        <span>{customer}</span>
                        <span className={accent ? 'sl-accent' : undefined}>{status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="modules" className="sl-modules" aria-labelledby="sl-modules-title">
          <div className="sl-wrap sl-modules-head">
            <div data-reveal="1" className="sl-modules-intro">
              <h2 id="sl-modules-title" className="sl-h2">
                Seven parts. One system.
              </h2>
              <p className="sl-lede">
                From the first message to the delivered parcel, every step writes to the same orders and stock, so
                nothing has to be reconciled later.
              </p>
            </div>
            <div className="sl-carousel-controls">
              <div aria-live="polite">
                {pad2(slide + 1)} / {pad2(MODULE_COUNT)}
              </div>
              <button type="button" className="sl-arrow" onClick={() => goSlide(slide - 1, true)} aria-label="Previous module">
                ←
              </button>
              <button type="button" className="sl-arrow" onClick={() => goSlide(slide + 1, true)} aria-label="Next module">
                →
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            className="sl-track"
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Sayar modules. Use arrow keys to move."
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onKeyDown={onTrackKey}
            onScroll={onTrackScroll}
          >
            {MODULES.map((module, i) => (
              <article
                key={module.name}
                className="sl-card"
                aria-roledescription="slide"
                aria-label={`${pad2(i + 1)} of ${pad2(MODULE_COUNT)}: ${module.name}`}
              >
                <div className="sl-card-copy">
                  <div className="sl-eyebrow">
                    {pad2(i + 1)} / {pad2(MODULE_COUNT)}
                  </div>
                  <h3>{module.name}</h3>
                  <p className="sl-card-tagline">{module.tagline}</p>
                  <ul className="sl-list">
                    {module.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
                <div className="sl-mock" aria-hidden="true">
                  {module.mock}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="pricing" className="sl-section" aria-labelledby="sl-pricing-title">
          <div className="sl-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(36px,4vw,56px)' }}>
            <div data-reveal="1" style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 760 }}>
              <h2 id="sl-pricing-title" className="sl-h2">
                Start free. Grow into it.
              </h2>
              <p className="sl-lede">
                Every account starts on Starter with the full WhatsApp checkout. Talk to us when you need more.
              </p>
            </div>

            <div data-reveal="1" className="sl-pricing-grid">
              <div className="sl-plan">
                <div className="sl-plan-head">
                  <div className="sl-plan-name">Starter</div>
                  <div className="sl-plan-price">Free to start</div>
                  <div className="sl-plan-note">No card needed to sign up</div>
                </div>
                <div className="sl-plan-body">
                  <p>Everything the app does, for one WhatsApp store.</p>
                  <ul className="sl-list">
                    <li>WhatsApp catalogue, search and checkout</li>
                    <li>Paystack payment links, or your own Paystack keys</li>
                    <li>Orders, customers and inventory</li>
                    <li>Shopify sync and Shipbubble delivery</li>
                    <li>Staff accounts and roles</li>
                  </ul>
                  <a href={signupPath} className="sl-btn sl-btn-md sl-btn-blue">
                    Get started free
                  </a>
                </div>
              </div>

              <div className="sl-plan is-featured">
                <div className="sl-plan-head">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                    <div className="sl-plan-name">Growth</div>
                    <div className="sl-plan-badge">For busy stores</div>
                  </div>
                  <div className="sl-plan-price">Talk to us</div>
                  <div className="sl-plan-note">Priced to your order volume</div>
                </div>
                <div className="sl-plan-body">
                  <p>Starter, plus hands-on help:</p>
                  <ul className="sl-list">
                    <li>Catalogue import done with you</li>
                    <li>Moving an existing Shopify catalogue</li>
                    <li>Delivery zones and Shipbubble set up</li>
                    <li>Priority support</li>
                  </ul>
                  <a href="#contact" onClick={go} className="sl-btn sl-btn-md sl-btn-blue">
                    Talk to us
                  </a>
                </div>
              </div>

              <div className="sl-plan">
                <div className="sl-plan-head">
                  <div className="sl-plan-name">Enterprise</div>
                  <div className="sl-plan-price">Let's talk</div>
                  <div className="sl-plan-note">Implementation priced by scope</div>
                </div>
                <div className="sl-plan-body">
                  <p>For several numbers, brands or stores.</p>
                  <ul className="sl-list">
                    <li>Volume pricing</li>
                    <li>Your own Meta app connection</li>
                    <li>Custom integrations</li>
                    <li>A named support contact</li>
                  </ul>
                  <a href="#contact" onClick={go} className="sl-btn sl-btn-md sl-btn-outline">
                    Book a walkthrough
                  </a>
                </div>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.5, maxWidth: 820, textWrap: 'pretty' }}>
              Paystack's processing fees apply to payments taken through checkout.
            </p>
          </div>
        </section>

        <section id="contact" className="sl-section" aria-labelledby="sl-contact-title">
          <div className="sl-wrap sl-contact-grid">
            <div data-reveal="1" className="sl-contact-copy">
              <h2 id="sl-contact-title" className="sl-h2">
                See your own store in the chat.
              </h2>
              <p className="sl-lede" style={{ maxWidth: 520, textWrap: 'pretty' }}>
                Thirty minutes, your catalogue, your WhatsApp number. We walk through setup with you, from connecting
                WhatsApp to your first paid order.
              </p>
              <div className="sl-contact-visual" aria-hidden="true">
                <div className="sl-mock">
                  <div className="sl-mock-head">
                    <span>Onboarding checklist</span>
                    <span>4 of 5</span>
                  </div>
                  {[
                    ['Business details', 'Done'],
                    ['WhatsApp connection', 'Done'],
                    ['Meta catalogue', 'Done'],
                    ['Payment details', 'Done'],
                    ['Fulfilment option', 'To do'],
                  ].map(([step, state]) => (
                    <div key={step} className="sl-mock-split">
                      <span>{step}</span>
                      <span className={state === 'Done' ? 'sl-accent' : undefined}>{state}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="sl-contact-links">
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                <a href={loginPath}>Already a merchant? Sign in</a>
              </div>
            </div>

            <div data-reveal="1">
              {sent ? (
                <div role="status" className="sl-sent">
                  <div className="sl-sent-title">Almost there.</div>
                  <p>
                    Your email app should have opened with the request filled in. Send it and we will reply to{' '}
                    <span className="sl-mono">{form.email}</span> within one working day with three times to choose
                    from.
                  </p>
                  <p>
                    Nothing opened? Write to{' '}
                    <a href={buildWalkthroughMailto(form)} className="sl-mono">
                      {CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="sl-form" aria-label="Book a walkthrough">
                  <div className="sl-field">
                    <label htmlFor="sl-f-name">Name</label>
                    <input type="text" autoComplete="name" {...fieldA11y('name')} />
                    {fieldError('name')}
                  </div>
                  <div className="sl-field">
                    <label htmlFor="sl-f-email">Work email</label>
                    <input type="email" autoComplete="email" {...fieldA11y('email')} />
                    {fieldError('email')}
                  </div>
                  <div className="sl-field">
                    <label htmlFor="sl-f-company">Business name</label>
                    <input type="text" autoComplete="organization" {...fieldA11y('company')} />
                    {fieldError('company')}
                  </div>
                  <div className="sl-field">
                    <label htmlFor="sl-f-volume">Orders a month</label>
                    <select {...fieldA11y('volume')}>
                      <option value="">Choose</option>
                      {VOLUME_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {fieldError('volume')}
                  </div>
                  <div className="sl-field">
                    <label htmlFor="sl-f-tools">
                      What you use today <span>(optional)</span>
                    </label>
                    <input type="text" {...fieldA11y('tools')} />
                  </div>
                  <button type="submit" className="sl-btn sl-btn-blue">
                    Book a walkthrough
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        <section className="sl-closing" aria-labelledby="sl-closing-title">
          <div data-reveal="1" className="sl-wrap sl-closing-inner">
            <h2 id="sl-closing-title">Start with one WhatsApp number. Add Shopify when you're ready.</h2>
            <a href={signupPath} className="sl-btn sl-btn-lg sl-btn-white">
              Get started free
            </a>
          </div>
        </section>
      </main>

      <footer className="sl-footer">
        <div className="sl-wrap sl-footer-inner">
          <div className="sl-footer-mark">sayar</div>
          <div className="sl-footer-cols">
            <div className="sl-footer-col">
              <div className="sl-eyebrow">Product</div>
              {MODULES.map((module) => (
                <a key={module.name} href="#modules" onClick={go}>
                  {module.name}
                </a>
              ))}
            </div>
            <div className="sl-footer-col">
              <div className="sl-eyebrow">Company</div>
              <a href="#top" onClick={go}>
                About
              </a>
              <a href="#pricing" onClick={go}>
                Pricing
              </a>
              <Link to="/blog">Blog</Link>
              <a href="#contact" onClick={go}>
                Contact
              </a>
            </div>
            <div className="sl-footer-col">
              <div className="sl-eyebrow">Get started</div>
              <a href={signupPath}>Create an account</a>
              <a href="#contact" onClick={go}>
                Book a walkthrough
              </a>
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
