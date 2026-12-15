import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { AVAILABILITY_LABEL, CATEGORIES, PRODUCTS, availabilityFor, findProduct, type Option } from '../data/products'
import { findStore } from '../data/stores'
import { pic } from '../data/images'
import { estimatedCleanWeight, fetchPrice, kg, money } from '../lib/utils'
import { ProductCard } from '../components/Shop'

function OptionGroup<T extends Option>({ label, items, value, onChange, hint }: { label: string; items: T[]; value: string; onChange: (id: string) => void; hint?: (o: T) => string }) {
  return (
    <fieldset className="opt-group">
      <legend>{label}</legend>
      <label className="select-wrap">
        <span className="sr-only">Select {label.toLowerCase()}</span>
        <select value={value} onChange={(event) => onChange(event.target.value)} aria-label={label}>
          {items.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}{hint ? ` · ${hint(o)}` : ''}
            </option>
          ))}
        </select>
        <span className="select-chevron" aria-hidden="true">⌄</span>
      </label>
    </fieldset>
  )
}

export default function Product() {
  const { id } = useParams()
  const p = findProduct(id)
  const { storeId, openStorePicker, addToCart, toast } = useApp()
  const store = findStore(storeId)

  const [weight, setWeight] = useState(p?.weights[1]?.id ?? p?.weights[0]?.id ?? '')
  const [cut, setCut] = useState(p?.cuts[0]?.id ?? '')
  const [cleaning, setCleaning] = useState(p?.cleaning[0]?.id ?? '')
  const [portion, setPortion] = useState(p?.portions[0]?.id ?? '')
  const [qty, setQty] = useState(1)
  const [price, setPrice] = useState<{ state: 'loading' | 'ok' | 'error'; perKg?: number }>({ state: 'loading' })

  useEffect(() => {
    if (!p) return
    let live = true
    setPrice({ state: 'loading' })
    fetchPrice(p).then(
      (perKg) => live && setPrice({ state: 'ok', perKg }),
      () => live && setPrice({ state: 'error' }),
    )
    return () => {
      live = false
    }
  }, [p])

  const related = useMemo(() => (p ? PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4) : []), [p])

  if (!p)
    return (
      <section className="container narrow page-pad">
        <h1>Product not found</h1>
        <Link to="/shop" className="btn btn-navy">Back to shop</Link>
      </section>
    )

  const w = p.weights.find((x) => x.id === weight)!
  const c = p.cuts.find((x) => x.id === cut)!
  const cl = p.cleaning.find((x) => x.id === cleaning)!
  const po = p.portions.find((x) => x.id === portion)!
  const est = estimatedCleanWeight(w.kg, cl.lossPct)
  const av = availabilityFor(storeId, p.id)
  const unit = price.perKg != null ? +(price.perKg * w.kg).toFixed(2) : null
  const canOrder = !!store && av === 'available' && price.state === 'ok'
  const catName = CATEGORIES.find((x) => x.id === p.category)?.name

  const confirmAdd = () => {
    if (unit == null || !store) return
    addToCart({
      productId: p.id,
      sku: p.sku,
      name: p.name,
      image: p.image,
      storeId: store.id,
      weightKg: w.kg,
      weightLabel: w.label,
      cut: c.label,
      cleaning: cl.label,
      cleaningLossPct: cl.lossPct,
      portion: po.label,
      estCleanKg: +est.toFixed(3),
      pricePerKg: price.perKg!,
      unitPrice: unit,
      qty,
      ack: { weightVariationPct: 10, cleaningLossPct: cl.lossPct, acceptedAt: new Date().toISOString() },
    })
    toast(`${p.name} added to your cart.`, 'success')
  }

  return (
    <>
      <nav className="container crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to={`/category/${p.category}`}>{catName}</Link> / <span aria-current="page">{p.name}</span>
      </nav>
      <section className="container pdp">
        <div className="pdp-media">
          <img src={pic(p.image, 1200)} alt={p.name} />
          {p.badge && <span className={`badge badge-${p.badge.toLowerCase()}`}>{p.badge}</span>}
        </div>

        <div className="pdp-info">
          <p className="kicker">{catName} · SKU {p.sku}</p>
          <h1>{p.name}</h1>
          <p className="script">{p.subtitle}</p>
          <p>{p.description}</p>

          <div className="pdp-price" aria-live="polite">
            {price.state === 'loading' && <span className="skeleton">Fetching today's price…</span>}
            {price.state === 'ok' && (
              <>
                <strong>{money(price.perKg!)}</strong>
                <span>/kg</span>
                {p.compareAtPerKg && <s>{money(p.compareAtPerKg)}</s>}
              </>
            )}
            {price.state === 'error' && (
              <div className="alert alert-error" role="alert">
                <strong>Price currently unavailable.</strong> We couldn't confirm today's price for this item, so it can't be ordered right now. Please check back soon or ask in store.
                <small>Ref: BC-PRICE-404 · SKU {p.sku}</small>
              </div>
            )}
          </div>

          {!store ? (
            <div className="alert alert-info">
              Select a store to check availability and order.{' '}
              <button className="link-btn" onClick={() => openStorePicker(true)}>Choose a store</button>
            </div>
          ) : av !== 'available' ? (
            <div className="alert alert-warn" role="alert">
              {AVAILABILITY_LABEL[av]} at <strong>{store.name}</strong>.{' '}
              <button className="link-btn" onClick={() => openStorePicker(true)}>Try another store</button>
            </div>
          ) : null}

          <OptionGroup label="Weight (before cleaning)" items={p.weights} value={weight} onChange={setWeight} />
          <OptionGroup label="Cut size" items={p.cuts} value={cut} onChange={setCut} />
          <OptionGroup label="Cleaning" items={p.cleaning} value={cleaning} onChange={setCleaning} hint={(o) => `${o.lossPct}% loss`} />
          <OptionGroup label="Portions" items={p.portions} value={portion} onChange={setPortion} />

          <div className="pdp-summary">
            <div>
              <span>Estimated weight after cleaning</span>
              <strong>≈ {kg(est)}</strong>
              <small>{w.label} − {cl.lossPct}% cleaning loss</small>
            </div>
            <div>
              <span>Item price</span>
              <strong>{unit != null ? money(unit) : '—'}</strong>
              <small>Pay in store at pickup</small>
            </div>
          </div>

          <div className="pdp-actions">
            <div className="qty" role="group" aria-label="Quantity">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
              <output aria-live="polite">{qty}</output>
              <button onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity">+</button>
            </div>
            <button className="btn btn-maroon grow" disabled={!canOrder} onClick={confirmAdd}>
              {unit != null ? `Add to cart · ${money(unit * qty)}` : 'Add to cart'}
            </button>
          </div>
          <p className="muted small">No free-text instructions needed — our butchers prepare exactly what you select.</p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container related">
          <h2>You may also like</h2>
          <div className="product-grid">
            {related.map((r) => <ProductCard key={r.id} p={r} />)}
          </div>
        </section>
      )}

    </>
  )
}
