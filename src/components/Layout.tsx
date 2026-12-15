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
  IconLayers,
  IconMenu,
  IconPhone,
  IconPin,
  IconReceipt,
  IconSearch,
  IconStore,
  IconUser,
} from './Art'
import { nowHour } from '../lib/utils'
import { CATEGORIES, PRODUCTS, type CategoryId } from '../data/products'
import { pic, type ImgSrc } from '../data/images'

// Keep the header menu focused on the core butcher categories. Seafood and
// BBQ & Marinated remain available through the shop/category pages and footer.
const HEADER_CATEGORIES = CATEGORIES.filter((c) => c.id !== 'seafood' && c.id !== 'marinated')

function Header() {
  const { cart, user, logout, storeId, openStorePicker } = useApp()
  const [drawer, setDrawer] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [q, setQ] = useState('')
  const [searchFocus, setSearchFocus] = useState(false)
  const [catOpen, setCatOpen] = useState(false)
  const [activeCat, setActiveCat] = useState<CategoryId>(CATEGORIES[0].id)
  const [mobileCat, setMobileCat] = useState<CategoryId | null>(null)
  const catRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLFormElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const nav = useNavigate()
  const loc = useLocation()
  const count = cart.reduce((n, c) => n + c.qty, 0)
  const store = findStore(storeId)

  const searchResults = (() => {
    const term = q.trim().toLowerCase()
    if (!term) return []
    const products = PRODUCTS.filter((p) => `${p.name} ${p.subtitle} ${p.sku} ${p.description}`.toLowerCase().includes(term))
      .slice(0, 5)
      .map((p) => ({ type: 'Product', label: p.name, meta: `${p.subtitle} · ${CATEGORIES.find((c) => c.id === p.category)?.name ?? 'Product'}`, to: `/product/${p.id}`, img: p.image as ImgSrc | null }))
    const categories = CATEGORIES.filter((c) => `${c.name} ${c.blurb}`.toLowerCase().includes(term))
      .slice(0, 3)
      .map((c) => ({ type: 'Category', label: c.name, meta: c.blurb, to: `/category/${c.id}`, img: catThumb(c.id) }))
    const stores = STORES.filter((s) => `${s.name} ${s.tagline} ${s.address}`.toLowerCase().includes(term))
      .slice(0, 3)
      .map((s) => ({ type: 'Store', label: s.name, meta: s.address, to: `/stores/${s.id}`, img: null }))
    return [...products, ...categories, ...stores]
  })()

  // Close everything on navigation.
  useEffect(() => {
    setDrawer(false)
    setCatOpen(false)
    setSearchFocus(false)
  }, [loc.pathname, loc.search, loc.hash])

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // Outside click + Escape close the popovers.
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node
      if (catRef.current && !catRef.current.contains(t)) setCatOpen(false)
      if (searchRef.current && !searchRef.current.contains(t)) setSearchFocus(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setCatOpen(false)
      setSearchFocus(false)
      setDrawer(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawer])

  const hoverOpen = () => {
    window.clearTimeout(closeTimer.current)
    if (window.matchMedia('(hover: hover)').matches) setCatOpen(true)
  }
  const hoverClose = () => {
    if (!window.matchMedia('(hover: hover)').matches) return
    closeTimer.current = window.setTimeout(() => setCatOpen(false), 180)
  }

  const goSearch = (to: string) => {
    nav(to)
    setQ('')
    setSearchFocus(false)
  }

  const activeProducts = PRODUCTS.filter((p) => p.category === activeCat)
  const activeCategory = CATEGORIES.find((c) => c.id === activeCat)!

  return (
    <header className={`lh ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="lh-bar">
        <button className="lh-burger" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)}>
          <IconMenu width={22} height={22} />
        </button>

        <Link to="/" className="lh-logo" aria-label="Iqbal Foods home">
          <BadgeLogo />
          <span className="lh-logo-text"><strong>Iqbal</strong><em>Foods</em></span>
        </Link>

        <button type="button" className="lh-loc" onClick={() => openStorePicker(true)} aria-label={store ? `Selected store: ${store.name}. Change store` : 'Choose your store'}>
          <IconPin width={16} height={16} className="lh-loc-pin" />
          <span className="lh-loc-copy">
            <strong>{store ? store.city : 'Select store'}<span className="lh-caret" aria-hidden="true">▾</span></strong>
            <small>{store ? `${store.name} · ${store.address}` : 'Choose a store for pickup'}</small>
          </span>
        </button>

        <form
          ref={searchRef}
          className={`lh-search ${searchFocus && q.trim() ? 'has-results' : ''}`}
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            if (q.trim()) goSearch(`/shop?q=${encodeURIComponent(q.trim())}`)
          }}
        >
          <label htmlFor="site-search" className="sr-only">Search products, categories or stores</label>
          <input
            id="site-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onFocus={() => setSearchFocus(true)}
            placeholder="Search for any delicious product"
            autoComplete="off"
          />
          <button type="submit" className="lh-search-btn" aria-label="Search"><IconSearch width={19} height={19} /></button>
          {searchFocus && q.trim() && (
            <div className="lh-results" aria-live="polite">
              {searchResults.length > 0 ? searchResults.map((r) => (
                <button type="button" className="lh-result" key={`${r.type}-${r.to}`} onClick={() => goSearch(r.to)}>
                  <span className="lh-result-thumb">{r.img ? <img src={pic(r.img, 120)} alt="" /> : <IconStore width={16} height={16} />}</span>
                  <span className="lh-result-copy"><strong>{r.label}</strong><small>{r.meta}</small></span>
                  <span className="lh-result-type">{r.type}</span>
                </button>
              )) : (
                <p className="lh-results-empty">No direct matches. Press Enter to search the catalogue for “{q}”.</p>
              )}
            </div>
          )}
        </form>

        <nav className="lh-nav" aria-label="Main">
          <div className="lh-cat" ref={catRef} onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
            <button
              type="button"
              className={`lh-link ${catOpen || loc.pathname === '/shop' ? 'is-active' : ''}`}
              aria-expanded={catOpen}
              aria-haspopup="true"
              onClick={() => setCatOpen((o) => !o)}
            >
              <IconLayers width={20} height={20} /><span>Categories</span>
            </button>
            {catOpen && (
              <div className="lh-mega" role="menu">
                <ul className="lh-mega-cats">
                  {HEADER_CATEGORIES.map((c) => (
                    <li key={c.id}>
                      <Link
                        to={`/category/${c.id}`}
                        role="menuitem"
                        className={activeCat === c.id ? 'is-active' : ''}
                        onMouseEnter={() => setActiveCat(c.id)}
                        onFocus={() => setActiveCat(c.id)}
                      >
                        <span className="lh-mega-thumb"><img src={pic(catThumb(c.id)!, 120)} alt="" /></span>
                        <span>{c.name}</span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link to="/shop" role="menuitem">
                      <span className="lh-mega-thumb lh-mega-all"><IconBag width={18} height={18} /></span>
                      <span>All products</span>
                    </Link>
                  </li>
                </ul>
                <div className="lh-mega-sub">
                  <p className="lh-mega-blurb">{activeCategory.blurb}</p>
                  <ul>
                    {activeProducts.map((p) => (
                      <li key={p.id}><Link to={`/product/${p.id}`} role="menuitem">{p.name}</Link></li>
                    ))}
                  </ul>
                  <Link to={`/category/${activeCat}`} className="lh-mega-viewall" role="menuitem">View all {activeCategory.name} →</Link>
                </div>
              </div>
            )}
          </div>
          <NavLink to="/stores" className={({ isActive }) => `lh-link ${isActive ? 'is-active' : ''}`}><IconStore width={20} height={20} /><span>Stores</span></NavLink>
          <NavLink to="/our-farm" className={({ isActive }) => `lh-link ${isActive ? 'is-active' : ''}`}><IconBarn width={20} height={20} /><span>Our Farm</span></NavLink>
          <NavLink to="/orders" className={({ isActive }) => `lh-link ${isActive ? 'is-active' : ''}`}><IconReceipt width={20} height={20} /><span>Orders</span></NavLink>
          {user ? (
            <div className="lh-user">
              <button type="button" className="lh-link" aria-haspopup="true"><IconUser width={20} height={20} /><span>{user.name.split(' ')[0]}</span></button>
              <div className="lh-user-drop" role="menu">
                <p className="lh-user-name">{user.name}{user.guest && <span className="tag">Guest</span>}</p>
                <Link to="/orders" role="menuitem">My orders</Link>
                <button role="menuitem" onClick={() => { logout(); nav('/') }}>Sign out</button>
              </div>
            </div>
          ) : (
            <NavLink to="/signin" className={({ isActive }) => `lh-link ${isActive ? 'is-active' : ''}`}><IconUser width={20} height={20} /><span>Login</span></NavLink>
          )}
        </nav>

        <Link to="/cart" className="lh-link lh-cart" aria-label={`Cart, ${count} items`}>
          <span className="lh-cart-ico"><IconCart width={20} height={20} />{count > 0 && <span className="lh-cart-count">{count}</span>}</span>
          <span>Cart</span>
        </Link>
      </div>

      {/* ---------- Mobile drawer ---------- */}
      <div className={`lh-drawer-backdrop ${drawer ? 'is-open' : ''}`} onClick={() => setDrawer(false)} aria-hidden="true" />
      <aside className={`lh-drawer ${drawer ? 'is-open' : ''}`} aria-label="Menu" aria-hidden={!drawer}>
        <div className="lh-drawer-head">
          <Link to="/" className="lh-logo"><BadgeLogo /><span className="lh-logo-text"><strong>Iqbal</strong><em>Foods</em></span></Link>
          <button className="icon-btn" aria-label="Close menu" onClick={() => setDrawer(false)}><IconClose /></button>
        </div>
        <form
          className="lh-search lh-drawer-search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            if (q.trim()) goSearch(`/shop?q=${encodeURIComponent(q.trim())}`)
          }}
        >
          <label htmlFor="drawer-site-search" className="sr-only">Search products, categories or stores</label>
          <input
            id="drawer-site-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onFocus={() => setSearchFocus(true)}
            placeholder="Search for any delicious product"
            autoComplete="off"
          />
          <button type="submit" className="lh-search-btn" aria-label="Search"><IconSearch width={19} height={19} /></button>
          {searchFocus && q.trim() && (
            <div className="lh-results" aria-live="polite">
              {searchResults.length > 0 ? searchResults.map((r) => (
                <button type="button" className="lh-result" key={`drawer-${r.type}-${r.to}`} onClick={() => goSearch(r.to)}>
                  <span className="lh-result-thumb">{r.img ? <img src={pic(r.img, 120)} alt="" /> : <IconStore width={16} height={16} />}</span>
                  <span className="lh-result-copy"><strong>{r.label}</strong><small>{r.meta}</small></span>
                  <span className="lh-result-type">{r.type}</span>
                </button>
              )) : (
                <p className="lh-results-empty">No direct matches. Press Enter to search the catalogue for “{q}”.</p>
              )}
            </div>
          )}
        </form>
        <button type="button" className="lh-drawer-loc" onClick={() => { setDrawer(false); openStorePicker(true) }}>
          <IconPin width={18} height={18} />
          <span><strong>{store ? store.name : 'Select your store'}</strong><small>{store ? store.address : 'Tap to choose a pickup store'}</small></span>
          <span aria-hidden="true">›</span>
        </button>
        <p className="lh-drawer-label">Shop by category</p>
        <ul className="lh-drawer-cats">
          {HEADER_CATEGORIES.map((c) => (
            <li key={c.id}>
              <button type="button" aria-expanded={mobileCat === c.id} onClick={() => setMobileCat((m) => (m === c.id ? null : c.id))}>
                <span className="lh-mega-thumb"><img src={pic(catThumb(c.id)!, 120)} alt="" /></span>
                <span>{c.name}</span>
                <span className={`lh-drawer-chev ${mobileCat === c.id ? 'is-open' : ''}`} aria-hidden="true">›</span>
              </button>
              {mobileCat === c.id && (
                <ul className="lh-drawer-sub">
                  {PRODUCTS.filter((p) => p.category === c.id).map((p) => <li key={p.id}><Link to={`/product/${p.id}`}>{p.name}</Link></li>)}
                  <li><Link to={`/category/${c.id}`} className="lh-mega-viewall">View all {c.name} →</Link></li>
                </ul>
              )}
            </li>
          ))}
        </ul>
        <p className="lh-drawer-label">Explore</p>
        <ul className="lh-drawer-links">
          <li><NavLink to="/" end><IconHome width={18} height={18} />Home</NavLink></li>
          <li><NavLink to="/shop"><IconBag width={18} height={18} />All products</NavLink></li>
          <li><NavLink to="/stores"><IconStore width={18} height={18} />Stores</NavLink></li>
          <li><NavLink to="/our-farm"><IconBarn width={18} height={18} />Our Farm</NavLink></li>
          <li><NavLink to="/orders"><IconReceipt width={18} height={18} />My Orders</NavLink></li>
          <li><Link to="/#contact"><IconPhone width={18} height={18} />Contact</Link></li>
          {user
            ? <li><button type="button" onClick={() => { logout(); nav('/') }}><IconUser width={18} height={18} />Sign out ({user.name})</button></li>
            : <li><NavLink to="/signin"><IconUser width={18} height={18} />Login / Sign up</NavLink></li>}
        </ul>
      </aside>
    </header>
  )
}

/** Round thumbnail for a category: the first product image in it. */
function catThumb(id: CategoryId): ImgSrc | null {
  return PRODUCTS.find((p) => p.category === id)?.image ?? null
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
            <li><Link to="/category/beef">Beef</Link></li>
            <li><Link to="/category/lamb-goat">Lamb &amp; Goat</Link></li>
            <li><Link to="/category/poultry">Poultry</Link></li>
            <li><Link to="/category/seafood">Seafood</Link></li>
            <li><Link to="/category/marinated">BBQ &amp; Marinated</Link></li>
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
