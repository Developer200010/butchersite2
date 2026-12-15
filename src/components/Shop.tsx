import { useRef, type MouseEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { AVAILABILITY_LABEL, availabilityFor, type Product } from '../data/products'
import { pic, type ImgSrc } from '../data/images'
import { money } from '../lib/utils'
import { IconChevL, IconChevR, Squiggle } from './Art'

type CardProps = {
  p: Product
  primary?: boolean
  /** Show availability for this store instead of the currently selected one. */
  storeId?: string
  /** Runs before navigating to the product; return false to cancel. */
  onOpen?: () => boolean
}

export function ProductCard({ p, primary = false, storeId: forStore, onOpen }: CardProps) {
  const { storeId: selected } = useApp()
  const av = availabilityFor(forStore ?? selected, p.id)
  const open = (e: MouseEvent) => {
    if (onOpen && !onOpen()) e.preventDefault()
  }
  return (
    <article className={`product-card ${av !== 'available' ? 'is-unavailable' : ''}`}>
      <Link to={`/product/${p.id}`} onClick={open} className="product-media" aria-label={`${p.name} — select options`}>
        <img src={pic(p.image, 600)} alt={p.name} loading="lazy" />
        {p.badge && <span className={`badge badge-${p.badge.toLowerCase()}`}>{p.badge}</span>}
        {av !== 'available' && <span className="avail-ribbon">{AVAILABILITY_LABEL[av]}</span>}
        <span className="product-peek" aria-hidden="true">
          {p.weights.length} weights · {p.cuts.length} cuts · {p.cleaning.length} cleaning
        </span>
      </Link>
      <h3 className="product-name">
        <Link to={`/product/${p.id}`} onClick={open}>
          {p.name} <span>({p.subtitle})</span>
        </Link>
      </h3>
      <p className="product-price">
        {p.pricePerKg == null ? (
          <span className="muted">Price unavailable</span>
        ) : (
          <>
            {p.compareAtPerKg && <s>{money(p.compareAtPerKg)}</s>} {money(p.pricePerKg)}
            <small>/kg</small>
          </>
        )}
      </p>
      <Link to={`/product/${p.id}`} onClick={open} className={`btn btn-sm ${primary ? 'btn-navy' : 'btn-ghost'} product-cta`}>
        Select option
      </Link>
    </article>
  )
}

export function ProductCarousel({ products }: { products: Product[] }) {
  const track = useRef<HTMLDivElement>(null)
  const go = (dir: 1 | -1) => {
    const t = track.current
    if (!t) return
    const card = t.querySelector<HTMLElement>('.product-card')
    t.scrollBy({ left: dir * ((card?.offsetWidth ?? 260) + 24), behavior: 'smooth' })
  }
  return (
    <div className="carousel">
      <button className="carousel-arrow prev" aria-label="Previous products" onClick={() => go(-1)}>
        <IconChevL />
      </button>
      <div className="carousel-track" ref={track} tabIndex={0} aria-label="Recommended products">
        {products.map((p, i) => (
          <ProductCard key={p.id} p={p} primary={i === 0} />
        ))}
      </div>
      <button className="carousel-arrow next" aria-label="Next products" onClick={() => go(1)}>
        <IconChevR />
      </button>
    </div>
  )
}

export function SectionTitle({ kicker, title, sub, light = false }: { kicker?: string; title: string; sub?: string; light?: boolean }) {
  return (
    <div className={`section-title ${light ? 'light' : ''}`}>
      {kicker && <><Squiggle className="squiggle" /><p className="kicker">{kicker}</p></>}
      <h2>{title}</h2>
      {sub && <p className="script">{sub}</p>}
    </div>
  )
}

export function PageBanner({ title, sub, image, children }: { title: string; sub?: string; image: ImgSrc; children?: ReactNode }) {
  return (
    <section className="page-banner">
      <div className="page-banner-img" style={{ backgroundImage: `url(${pic(image, 1600)})` }} aria-hidden="true" />
      <div className="container">
        <div className="maroon-box small">
          <h1>{title}</h1>
          {sub && <p>{sub}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}
