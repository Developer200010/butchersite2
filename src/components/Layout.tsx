import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { STORES, findStore } from '../data/stores'
import {
  BadgeLogo,
  IconBag,
  IconBarn,
  IconCart,
  IconClock,
  IconClose,
  IconHome,
  IconMenu,
  IconPhone,
  IconPin,
  IconReceipt,
  IconSearch,
  IconStore,
  IconUser,
} from './Art'
import { nowHour } from '../lib/utils'
import { CATEGORIES, PRODUCTS } from '../data/products'

const NAV = [
  { to: '/', label: 'Home', Icon: IconHome, end: true },
  { to: '/our-farm', label: 'Our Farm', Icon: IconBarn },
  { to: '/shop', label: 'Products', Icon: IconBag },
  { to: '/stores', label: 'Stores', Icon: IconStore },
  { to: '/orders', label: 'My Orders', Icon: IconReceipt },
  { to: '/#contact', label: 'Contact', Icon: IconPhone },
]

function Header() {
  const { cart, user, logout } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [q, setQ] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const nav = useNavigate()
  const loc = useLocation()
  const count = cart.reduce((n, c) => n + c.qty, 0)
  const searchResults = (() => {
    const term = q.trim().toLowerCase()
    if (!term) return []
    const products = PRODUCTS.filter((p) => `${p.name} ${p.subtitle} ${p.sku} ${p.description}`.toLowerCase().includes(term))
      .slice(0, 5)
      .map((p) => ({ type: 'Product', label: p.name, meta: `${p.subtitle} · ${CATEGORIES.find((c) => c.id === p.category)?.name ?? 'Product'}`, to: `/product/${p.id}` }))
    const categories = CATEGORIES.filter((c) => `${c.name} ${c.blurb}`.toLowerCase().includes(term))
      .slice(0, 3)
      .map((c) => ({ type: 'Category', label: c.name, meta: c.blurb, to: `/shop?c=${c.id}` }))
    const stores = STORES.filter((s) => `${s.name} ${s.tagline} ${s.address}`.toLowerCase().includes(term))
      .slice(0, 3)
      .map((s) => ({ type: 'Store', label: s.name, meta: s.address, to: `/stores/${s.id}` }))
    return [...products, ...categories, ...stores]
  })()

  useEffect(() => setOpen(false), [loc.pathname, loc.hash])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <Link to="/" className="brand-badge" aria-label="Iqbal Foods home">
        <BadgeLogo />
      </Link>

      <div className="header-right">
        <nav className={`nav-pill ${open ? 'is-open' : ''}`} aria-label="Main">
          <ul>
            {NAV.map((n) => (
              <li key={n.label}>
                <NavLink to={n.to} end={n.end} className={({ isActive }) => (isActive && !n.to.includes('#') ? 'active' : '')}>
                  <n.Icon className="nav-ico" width={15} height={15} />
                  <span>{n.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="nav-tools">
            <button className="icon-btn" aria-label="Search products" onClick={() => setSearchOpen((s) => !s)}>
              <IconSearch />
            </button>
            <Link to="/cart" className="icon-btn cart-btn" aria-label={`Cart, ${count} items`}>
              <IconCart />
              {count > 0 && <span className="cart-count">{count}</span>}
            </Link>
            {user ? (
              <div className="user-menu">
                <button className="icon-btn" aria-label="Account menu" aria-haspopup="true">
                  <IconUser />
                </button>
                <div className="user-drop" role="menu">
                  <p className="user-name">
                    {user.name}
                    {user.guest && <span className="tag">Guest</span>}
                  </p>
                  <Link to="/orders" role="menuitem">My orders</Link>
                  <button role="menuitem" onClick={() => { logout(); nav('/') }}>Sign out</button>
                </div>
              </div>
            ) : (
              <Link to="/signin" className="icon-btn" aria-label="Sign in">
                <IconUser />
              </Link>
            )}
          </div>
        </nav>

        <button className="menu-toggle icon-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>

      {searchOpen && (
        <div className="search-pop">
          <form
            className="search-form"
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            if (!q.trim()) return
            nav(`/shop?q=${encodeURIComponent(q.trim())}`)
            setSearchOpen(false)
          }}
        >
          <label htmlFor="site-search" className="sr-only">Search products, categories or stores</label>
          <input id="site-search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search ribeye, chicken, lamb…" />
          <button className="btn btn-navy btn-sm">Search</button>
          </form>
          {q.trim() && (
            <div className="search-results" aria-live="polite">
              {searchResults.length > 0 ? searchResults.map((result) => (
                <button
                  type="button"
                  className="search-result"
                  key={`${result.type}-${result.to}`}
                  onClick={() => { nav(result.to); setQ(''); setSearchOpen(false) }}
                >
                  <span className="search-result-type">{result.type}</span>
                  <span className="search-result-copy"><strong>{result.label}</strong><small>{result.meta}</small></span>
                  <span className="search-result-arrow" aria-hidden="true">→</span>
                </button>
              )) : (
                <p className="search-empty">No direct matches. Press Search to browse catalogue results for “{q}”.</p>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-grid">
        <div>
          <div className="footer-badge"><BadgeLogo /></div>
          <p className="muted-light">
            Halal butchers serving the Greater Toronto Area. Order ahead, pick up fresh, pay in store.
          </p>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li><Link to="/shop?c=beef">Beef</Link></li>
            <li><Link to="/shop?c=lamb-goat">Lamb &amp; Goat</Link></li>
            <li><Link to="/shop?c=poultry">Poultry</Link></li>
            <li><Link to="/shop?c=seafood">Seafood</Link></li>
            <li><Link to="/shop?c=marinated">BBQ &amp; Marinated</Link></li>
          </ul>
        </div>
        <div>
          <h4>Help</h4>
          <ul>
            <li><Link to="/our-farm">Our farm</Link></li>
            <li><Link to="/stores">Find a store</Link></li>
            <li><Link to="/orders">Track an order</Link></li>
            <li><Link to="/#how">How pickup works</Link></li>
            <li><Link to="/signin">Sign in</Link></li>
          </ul>
        </div>
        <div>
          <h4>Visit us</h4>
          <ul className="contact-list">
            <li><IconPhone width={15} /> (416) 555-0142</li>
            <li><IconClock width={15} /> Pickup daily 10 AM – 10 PM</li>
            <li><IconPin width={15} /> {STORES.length} stores across the GTA</li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Iqbal Foods. All rights reserved. Photography via Pexels.</p>
        <a className="dh-credit" href="https://digitalheroesco.com/" target="_blank" rel="noopener noreferrer">
          <span>Made with <span aria-label="love">❤️</span> by Digital Heroes</span>
          <img src="/brand/digital-heroes-logo.webp" alt="Digital Heroes" width={96} height={36} loading="lazy" />
        </a>
      </div>
    </footer>
  )
}

export function StorePicker() {
  const { storePickerOpen, openStorePicker, storeId, setStore, cart, toast } = useApp()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const hour = nowHour()

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (storePickerOpen && !d.open) d.showModal()
    if (!storePickerOpen && d.open) d.close()
  }, [storePickerOpen])

  const choose = (id: string) => {
    if (id !== storeId && cart.length && !window.confirm('Changing store will empty your cart, because availability differs per store. Continue?')) return
    setStore(id)
    openStorePicker(false)
    toast(`You're now shopping at ${findStore(id)!.name}.`, 'success')
  }

  return (
    <dialog ref={dialogRef} className="modal" aria-labelledby="store-picker-title" onClose={() => openStorePicker(false)}>
      <div className="modal-head">
        <div>
          <p className="kicker">Step 1</p>
          <h2 id="store-picker-title">Choose your store</h2>
          <p className="muted">Products, availability and pickup times are specific to each location.</p>
        </div>
        <button className="icon-btn" aria-label="Close" onClick={() => openStorePicker(false)}><IconClose /></button>
      </div>
      <ul className="store-list">
        {STORES.map((s) => {
          const openNow = hour >= s.hours.open && hour < s.hours.close
          return (
            <li key={s.id}>
              <button className={`store-option ${storeId === s.id ? 'selected' : ''}`} onClick={() => choose(s.id)}>
                <span className="store-option-main">
                  <strong>{s.name}</strong>
                  <span className="muted">{s.address}</span>
                </span>
                <span className="store-option-meta">
                  <span className={`dot ${openNow ? 'ok' : 'off'}`}>{openNow ? 'Open now' : 'Closed'}</span>
                  {!s.acceptingOrders && <span className="tag tag-warn">Orders paused</span>}
                  {storeId === s.id && <span className="tag tag-ok">Selected</span>}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </dialog>
  )
}

function Toasts() {
  const { toasts } = useApp()
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.kind}`}>
          {t.kind === 'sms' && <span className="toast-label">SMS</span>}
          {t.text}
        </div>
      ))}
    </div>
  )
}

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

const FONT_OPTIONS = [
  { id: 'system', label: 'System Sans', sample: 'Aa', body: "system-ui, -apple-system, 'Segoe UI', sans-serif", heading: "system-ui, -apple-system, 'Segoe UI', sans-serif" },
  { id: 'arial', label: 'Arial', sample: 'Aa', body: "Arial, Helvetica, sans-serif", heading: "Arial, Helvetica, sans-serif" },
  { id: 'verdana', label: 'Verdana', sample: 'Aa', body: "Verdana, Geneva, sans-serif", heading: "Verdana, Geneva, sans-serif" },
  { id: 'trebuchet', label: 'Trebuchet', sample: 'Aa', body: "'Trebuchet MS', Arial, sans-serif", heading: "'Trebuchet MS', Arial, sans-serif" },
  { id: 'georgia', label: 'Georgia', sample: 'Aa', body: "Georgia, 'Times New Roman', serif", heading: "Georgia, 'Times New Roman', serif" },
] as const

type FontId = (typeof FONT_OPTIONS)[number]['id']

function AccessibilityTools() {
  const [fontSize, setFontSize] = useState(() => Number(localStorage.getItem('iqbal-font-size') ?? '1'))
  const [fontId, setFontId] = useState<FontId>(() => {
    const saved = localStorage.getItem('iqbal-font') as FontId | null
    return FONT_OPTIONS.some((font) => font.id === saved) ? saved! : 'system'
  })
  const [open, setOpen] = useState(false)

  const selectedFont = FONT_OPTIONS.find((font) => font.id === fontId) ?? FONT_OPTIONS[0]

  useEffect(() => {
    document.documentElement.style.setProperty('--access-font-scale', String(fontSize))
    localStorage.setItem('iqbal-font-size', String(fontSize))
  }, [fontSize])

  useEffect(() => {
    document.documentElement.style.setProperty('--access-font', selectedFont.body)
    document.documentElement.style.setProperty('--access-heading-font', selectedFont.heading)
    localStorage.setItem('iqbal-font', fontId)
  }, [fontId, selectedFont])

  const adjustSize = (amount: number) => setFontSize((size) => Math.min(1.25, Math.max(0.9, Number((size + amount).toFixed(2)))))

  return (
    <aside className="access-tools" aria-label="Reading preferences">
      <button className="access-tool-btn access-size-button" type="button" onClick={() => adjustSize(0.1)} aria-label="Increase font size" title="Increase font size">
        <span aria-hidden="true">A<sup>+</sup></span>
      </button>
      <div className="font-tool-wrap">
        <button className={`access-tool-btn ${open ? 'is-active' : ''}`} type="button" onClick={() => setOpen((isOpen) => !isOpen)} aria-expanded={open} aria-controls="font-preferences" aria-label="Choose font" title="Choose font">
          <span aria-hidden="true">Aa</span>
        </button>
        {open && (
          <div className="font-preferences" id="font-preferences" role="dialog" aria-label="Reading preferences">
            <div className="font-preferences-head">
              <div>
                <span className="kicker">Easy reading</span>
                <strong>Choose your font</strong>
              </div>
              <button className="font-close" type="button" onClick={() => setOpen(false)} aria-label="Close font preferences">×</button>
            </div>
            <div className="font-size-control">
              <span>Text size</span>
              <div className="font-size-buttons">
                <button type="button" onClick={() => adjustSize(-0.1)} disabled={fontSize <= 0.9} aria-label="Decrease font size">A−</button>
                <output aria-live="polite">{Math.round(fontSize * 100)}%</output>
                <button type="button" onClick={() => adjustSize(0.1)} disabled={fontSize >= 1.25} aria-label="Increase font size">A+</button>
              </div>
            </div>
            <div className="font-options" role="radiogroup" aria-label="Font choices">
              {FONT_OPTIONS.map((font) => (
                <button key={font.id} className={`font-option ${font.id === fontId ? 'is-selected' : ''}`} type="button" onClick={() => setFontId(font.id)} role="radio" aria-checked={font.id === fontId}>
                  <span className="font-option-sample" style={{ fontFamily: font.body }}>{font.sample}</span>
                  <span>{font.label}</span>
                  {font.id === fontId && <span className="font-check" aria-hidden="true">✓</span>}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}

export default function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollManager />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <AccessibilityTools />
      <StorePicker />
      <Toasts />
    </>
  )
}
