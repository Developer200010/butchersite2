import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { STORES, findStore } from '../data/stores'
import { CATEGORIES, PRODUCTS, availabilityFor } from '../data/products'
import { pic } from '../data/images'
import { PICKUP_WINDOWS, nowHour, windowState } from '../lib/utils'
import Reveal from '../components/Reveal'
import { SectionTitle, ProductCard } from '../components/Shop'
import { BadgeLogo, IconChevL, IconChevR, IconClock, IconPhone, IconPin } from '../components/Art'

const fmtHour = (h: number) => `${h > 12 ? h - 12 : h}:00 ${h >= 12 ? 'PM' : 'AM'}`

export default function StorePage() {
  const { id } = useParams()
  const store = findStore(id)
  const { storeId, setStore, cart, toast } = useApp()
  const nav = useNavigate()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [params] = useSearchParams()
  const { hash } = useLocation()
  const [cat, setCat] = useState<string>(() => params.get('cat') ?? 'all')
  const slides = store?.slides ?? []
  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), [slides.length])

  useEffect(() => {
    if (paused || slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setI((x) => (x + 1) % slides.length), 6000)
    return () => window.clearInterval(t)
  }, [paused, slides.length])

  const products = useMemo(() => (store ? PRODUCTS.filter((p) => store.productIds.includes(p.id)) : []), [store])
  const cats = useMemo(() => CATEGORIES.filter((c) => products.some((p) => p.category === c.id)), [products])
  const shown = cat === 'all' || !cats.some((c) => c.id === cat) ? products : products.filter((p) => p.category === cat)

  // Coming from a category page: jump straight to the (filtered) product list
  useEffect(() => {
    if (hash !== '#products') return
    const t = window.setTimeout(() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150)
    return () => window.clearTimeout(t)
  }, [hash, id])

  if (!store)
    return (
      <section className="container narrow page-pad center">
        <h1 className="page-title">Store not found</h1>
        <p className="muted">This location may have moved or closed.</p>
        <Link to="/stores" className="btn btn-maroon">See all stores</Link>
      </section>
    )

  const hour = nowHour()
  const openNow = hour >= store.hours.open && hour < store.hours.close
  const windowsLeft = PICKUP_WINDOWS.filter((w) => windowState(w, hour) === 'open')
  const inStock = products.filter((p) => availabilityFor(store.id, p.id) === 'available').length
  const isMine = storeId === store.id
  const others = STORES.filter((s) => s.id !== store.id)
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Iqbal Foods ${store.address}`)}`

  /** Make this the selected store (asks first if that would empty the cart). */
  const choose = () => {
    if (isMine) return true
    if (cart.length && !window.confirm('Shopping at this store will empty your current cart, because availability differs per store. Continue?')) return false
    setStore(store.id)
    toast(`You're now shopping at ${store.name}.`, 'success')
    return true
  }

  return (
    <>
      {/* ---------- Carousel ---------- */}
      <section
        className="hero store-hero"
        aria-roledescription="carousel"
        aria-label={`${store.name} highlights`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {slides.map((s, n) => (
          <div
            key={s.title}
            className={`hero-slide hero-slide-full ${n === i ? 'is-active' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${n + 1} of ${slides.length}`}
            aria-hidden={n !== i}
          >
            <div className="hero-bg">
              <img src={pic(s.img, 2000)} alt={s.alt} fetchPriority={n === 0 ? 'high' : 'auto'} />
            </div>
            <div className="container hero-inner">
              <div className="maroon-box small">
                <p className="kicker light">Iqbal Foods · {store.name}</p>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </div>
            </div>
          </div>
        ))}
        {slides.length > 1 && (
          <div className="hero-controls">
            <button className="icon-btn" onClick={() => go(i - 1)} aria-label="Previous slide"><IconChevL /></button>
            <div className="hero-dots">
              {slides.map((s, n) => (
                <button key={s.title} className={n === i ? 'active' : ''} onClick={() => go(n)} aria-label={`Go to slide ${n + 1}`} aria-current={n === i} />
              ))}
            </div>
            <button className="hero-next" onClick={() => go(i + 1)} aria-label="Next slide">
              Next <IconChevR width={14} />
            </button>
          </div>
        )}
      </section>

      {/* ---------- Store identity ---------- */}
      <section className="container store-id-wrap">
        <Reveal className="store-id">
          <div className="store-logo">
            {store.logo ? <img src={pic(store.logo, 400)} alt={`${store.name} logo`} /> : <BadgeLogo />}
          </div>
          <div className="store-id-main">
            <p className="kicker">{store.tagline}</p>
            <h1>{store.name}</h1>
            <p className="store-about">{store.about}</p>
            <ul className="store-facts">
              <li><IconPin width={16} /> {store.address}</li>
              <li><IconPhone width={16} /> <a href={`tel:${store.phone.replace(/\D/g, '')}`}>{store.phone}</a></li>
              <li><IconClock width={16} /> {fmtHour(store.hours.open)} – {fmtHour(store.hours.close)}, daily</li>
            </ul>
          </div>
          <div className="store-id-side">
            <span className={`dot ${openNow ? 'ok' : 'off'}`}>{openNow ? 'Open now' : 'Closed now'}</span>
            {!store.acceptingOrders ? (
              <div className="alert alert-warn">Orders paused right now — you can still browse.</div>
            ) : (
              <p className="store-next">
                {windowsLeft[0] ? <>Next pickup <strong>{windowsLeft[0].label}</strong></> : 'No pickup windows left today'}
              </p>
            )}
            {isMine ? (
              <span className="tag tag-ok">Your selected store</span>
            ) : (
              <button className="btn btn-maroon" onClick={choose}>Shop this store</button>
            )}
            <a className="link-btn" href={mapUrl} target="_blank" rel="noopener noreferrer">Get directions ↗</a>
          </div>
        </Reveal>

        <ul className="store-stats">
          <li><strong>{products.length}</strong><span>Products listed</span></li>
          <li><strong>{inStock}</strong><span>In stock today</span></li>
          <li><strong>{windowsLeft.length}</strong><span>Pickup windows left</span></li>
          <li><strong>$0</strong><span>Paid online — pay in store</span></li>
        </ul>
      </section>

      {/* ---------- Products ---------- */}
      <section className="container store-products" id="products">
        <div className="cat-tabs store-tabs" role="tablist" aria-label="Categories">
          {[{ id: 'all', name: `All (${products.length})` }, ...cats.map((c) => ({ id: c.id, name: c.name }))].map((c) => (
            <button key={c.id} role="tab" aria-selected={cat === c.id} className={cat === c.id ? 'active' : ''} onClick={() => setCat(c.id)}>
              {c.name}
            </button>
          ))}
        </div>
        <div className="product-grid">
          {shown.map((p, n) => (
            <Reveal key={p.id} delay={(n % 4) * 70}>
              <ProductCard p={p} storeId={store.id} onOpen={choose} />
            </Reveal>
          ))}
        </div>
        <div className="store-products-cta">
          <button className="btn btn-navy" onClick={() => choose() && nav('/shop')}>View full catalogue for this store</button>
        </div>
      </section>

      {/* ---------- Other stores ---------- */}
      <section className="store-others">
        <div className="container">
          <SectionTitle kicker="More locations" title="Other Iqbal Foods stores" />
          <div className="store-other-grid">
            {others.map((s, n) => (
              <Reveal key={s.id} delay={n * 90}>
                <Link to={`/stores/${s.id}`} className="store-other">
                  <span className="store-other-img">
                    <img src={pic(s.slides[0].img, 700)} alt="" loading="lazy" />
                  </span>
                  <span className="store-other-body">
                    <strong>{s.name}</strong>
                    <span className="muted">{s.tagline}</span>
                    <span className="cat-link">Visit store →</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
