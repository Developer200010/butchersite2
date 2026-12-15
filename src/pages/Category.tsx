import { Link, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { CATEGORY_TILES, findTile, productsFor, tileImage } from '../data/categories'
import { availabilityFor } from '../data/products'
import { STORES, findStore, type Store } from '../data/stores'
import { pic } from '../data/images'
import { nowHour } from '../lib/utils'
import { IconClock, IconPin, IconStore } from '../components/Art'

const fmtHour = (h: number) => `${h % 12 || 12} ${h >= 12 ? 'PM' : 'AM'}`

export default function Category() {
  const { slug } = useParams()
  const tile = findTile(slug)
  const { storeId } = useApp()
  const hour = nowHour()

  if (!tile) {
    return (
      <section className="container narrow page-pad center">
        <h1 className="page-title">Category not found</h1>
        <p className="muted">This category doesn't exist or has no products right now.</p>
        <Link to="/shop" className="btn btn-maroon">Browse all products</Link>
      </section>
    )
  }

  const items = productsFor(tile)
  const total = items.length
  // When every product in the tile shares one catalogue category, open the store page filtered to it
  const cats = [...new Set(items.map((p) => p.category))]
  const catQuery = cats.length === 1 ? `?cat=${cats[0]}` : ''

  /** Stores that list at least one product of this category; your store first, then by item count. */
  const stores = STORES.map((s: Store) => ({
    store: s,
    count: items.filter((p) => availabilityFor(s.id, p.id) === 'available').length,
  }))
    .filter((x) => x.count > 0)
    .sort((a, b) => Number(b.store.id === storeId) - Number(a.store.id === storeId) || b.count - a.count)

  const selectedStore = findStore(storeId)

  return (
    <div className="cat-page">
      <section className="cat-hero">
        <div className="container cat-hero-inner">
          <div className="cat-hero-copy">
            <nav className="cat-crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span aria-hidden="true">›</span>
              <Link to="/shop">Shop</Link><span aria-hidden="true">›</span>
              <span aria-current="page">{tile.name}</span>
            </nav>
            <h1>{tile.name}</h1>
            <p>{tile.blurb}</p>
            <ul className="cat-hero-facts">
              <li><strong>{total}</strong> {total === 1 ? 'product' : 'products'}</li>
              <li><strong>{STORES.filter((s) => productsFor(tile).some((p) => availabilityFor(s.id, p.id) !== 'unavailable')).length}</strong> stores</li>
              <li>100% Zabiha Halal</li>
            </ul>
          </div>
          <div className={`plate plate-lg is-${tile.rim ?? 'dark'}`} aria-hidden="true">
            <img src={pic(tileImage(tile), 500)} alt="" />
          </div>
        </div>
      </section>

      {/* Category strip, like Licious' top category scroller */}
      <nav className="container cat-strip" aria-label="All categories">
        {CATEGORY_TILES.filter((t) => !t.hidden || t.slug === tile.slug).map((t) => (
          <Link key={t.slug} to={`/category/${t.slug}`} className={`cat-strip-item ${t.slug === tile.slug ? 'is-active' : ''}`} aria-current={t.slug === tile.slug ? 'page' : undefined}>
            <span className={`plate plate-sm is-${t.rim ?? 'dark'}`}><img src={pic(tileImage(t), 160)} alt="" loading="lazy" /></span>
            <span>{t.name}</span>
          </Link>
        ))}
      </nav>

      <section className="container cat-body">
        <p className="cat-count" aria-live="polite">
          <strong>{stores.length}</strong> {stores.length === 1 ? 'store sells' : 'stores sell'} {tile.name}
          {selectedStore && <span className="cat-count-store"><IconPin width={13} height={13} />Your store: {selectedStore.name}</span>}
        </p>

        {stores.length === 0 ? (
          <div className="cat-empty">
            <IconStore width={34} height={34} />
            <strong>No store has {tile.name} in stock right now</strong>
            <Link to="/stores" className="btn btn-maroon btn-sm">See all stores</Link>
          </div>
        ) : (
          <div className="cs-grid">
            {stores.map(({ store: s, count }, i) => {
              const open = hour >= s.hours.open && hour < s.hours.close
              const mine = s.id === storeId
              return (
                <Link
                  key={s.id}
                  to={`/stores/${s.id}${catQuery}#products`}
                  className={`cs-card ${mine ? 'is-mine' : ''}`}
                  style={{ animationDelay: `${i * 60}ms` }}
                  aria-label={`${s.name}: ${count} ${tile.name} ${count === 1 ? 'item' : 'items'}`}
                >
                  <div className="cs-media">
                    <img src={pic(s.slides[0]?.img ?? tileImage(tile), 600)} alt="" loading="lazy" />
                    {mine && <span className="cs-mine">Your store</span>}
                  </div>
                  <div className="cs-body">
                    <h3>{s.name}</h3>
                    <p className="cs-addr"><IconPin width={13} height={13} />{s.address}</p>
                    <div className="cs-meta">
                      <span className={`cs-status ${open ? 'is-open' : 'is-closed'}`}>
                        <IconClock width={12} height={12} />
                        {open ? `Open · till ${fmtHour(s.hours.close)}` : `Closed · opens ${fmtHour(s.hours.open)}`}
                      </span>
                      {!s.acceptingOrders && <span className="cs-paused">Orders paused</span>}
                    </div>
                    <div className="cs-foot">
                      <span><strong>{count}</strong> {tile.name} {count === 1 ? 'item' : 'items'}</span>
                      <span className="cs-go" aria-hidden="true">View store →</span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
