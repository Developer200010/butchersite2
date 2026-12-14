import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { CATEGORIES, PRODUCTS, availabilityFor } from '../data/products'
import { findStore, storeLists } from '../data/stores'
import { IMG } from '../data/images'
import { PageBanner, ProductCard } from '../components/Shop'
import Reveal from '../components/Reveal'
import { IconPin } from '../components/Art'

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const { storeId, openStorePicker } = useApp()
  const store = findStore(storeId)
  const cat = params.get('c') ?? 'all'
  const q = (params.get('q') ?? '').trim().toLowerCase()
  const sort = params.get('sort') ?? 'featured'
  const onlyAvail = params.get('avail') === '1'

  const list = useMemo(() => {
    let l = PRODUCTS.filter(
      (p) =>
        storeLists(storeId, p.id) &&
        (cat === 'all' || p.category === cat) &&
        (!q || `${p.name} ${p.subtitle} ${p.sku}`.toLowerCase().includes(q)),
    )
    if (onlyAvail) l = l.filter((p) => availabilityFor(storeId, p.id) === 'available')
    if (sort === 'low') l = [...l].sort((a, b) => (a.pricePerKg ?? 999) - (b.pricePerKg ?? 999))
    if (sort === 'high') l = [...l].sort((a, b) => (b.pricePerKg ?? 0) - (a.pricePerKg ?? 0))
    return l
  }, [cat, q, sort, onlyAvail, storeId])

  const set = (k: string, v: string | null) => {
    const n = new URLSearchParams(params)
    if (v == null || v === '') n.delete(k)
    else n.set(k, v)
    setParams(n, { replace: true })
  }

  return (
    <>
      <PageBanner title="Our Butcher Counter" sub="Hand-cut halal meat, ready for same-day pickup." image={IMG.rawCuts} />
      <section className="container shop">
        {!store ? (
          <Reveal className="store-gate">
            <IconPin width={34} height={34} />
            <h2>Select a store to start shopping</h2>
            <p className="muted">Each Iqbal Foods location has its own stock and pickup times, so we'll show you exactly what's available near you.</p>
            <button className="btn btn-maroon" onClick={() => openStorePicker(true)}>Choose a store</button>
          </Reveal>
        ) : (
          <>
            <div className="shop-store-bar">
              <p>
                <IconPin width={16} /> Showing products for <strong>{store.name}</strong>
                {!store.acceptingOrders && <span className="tag tag-warn">Orders paused</span>}
              </p>
              <button className="link-btn" onClick={() => openStorePicker(true)}>Change store</button>
            </div>

            <div className="shop-toolbar">
              <div className="cat-tabs" role="tablist" aria-label="Categories">
                {[{ id: 'all', name: 'All' }, ...CATEGORIES].map((c) => (
                  <button key={c.id} role="tab" aria-selected={cat === c.id} className={cat === c.id ? 'active' : ''} onClick={() => set('c', c.id === 'all' ? null : c.id)}>
                    {c.name}
                  </button>
                ))}
              </div>
              <div className="shop-filters">
                <label className="check">
                  <input type="checkbox" checked={onlyAvail} onChange={(e) => set('avail', e.target.checked ? '1' : null)} />
                  In stock only
                </label>
                <label className="sr-only" htmlFor="sort">Sort</label>
                <select id="sort" value={sort} onChange={(e) => set('sort', e.target.value)}>
                  <option value="featured">Featured</option>
                  <option value="low">Price: low to high</option>
                  <option value="high">Price: high to low</option>
                </select>
              </div>
            </div>

            {q && (
              <p className="muted search-note">
                Results for “{q}” <button className="link-btn" onClick={() => set('q', null)}>Clear</button>
              </p>
            )}

            {list.length === 0 ? (
              <div className="empty">
                <h3>No products found</h3>
                <p className="muted">Try another category or clear your search.</p>
              </div>
            ) : (
              <div className="product-grid">
                {list.map((p, n) => (
                  <Reveal key={p.id} delay={(n % 4) * 70}>
                    <ProductCard p={p} />
                  </Reveal>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </>
  )
}
