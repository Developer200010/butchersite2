import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { STORES, type Store } from '../data/stores'
import { pic } from '../data/images'
import { nowHour } from '../lib/utils'
import { IconCheck, IconClock, IconClose, IconPhone, IconPin, IconSearch, IconStore } from '../components/Art'
import meatStore from '../assets/meat-store.jpg'

const mapsUrl = (s: Store) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.address)}`
const embedUrl = (s: Store) => `https://maps.google.com/maps?q=${encodeURIComponent(s.address)}&z=15&output=embed`
const fmtH = (h: number) => `${h % 12 === 0 ? 12 : h % 12} ${h >= 12 && h < 24 ? 'PM' : 'AM'}`
const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

/** Haversine distance in km. */
function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371
  const toRad = (d: number) => (d * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

function storeStatus(store: Store, hour: number) {
  const open = hour >= store.hours.open && hour < store.hours.close
  const closingSoon = open && store.hours.close - hour <= 1
  const text = open
    ? `${closingSoon ? 'Closing soon' : 'Open'} · until ${fmtH(store.hours.close)}`
    : `Closed · opens ${hour < store.hours.open ? '' : 'tomorrow '}${fmtH(store.hours.open)}`
  return { open, closingSoon, text }
}

const CITIES = ['all', ...Array.from(new Set(STORES.map((s) => s.city)))]

type GeoState = 'idle' | 'locating' | 'ok' | 'error'

export default function Stores() {
  const { storeId } = useApp()
  const navigate = useNavigate()
  const hour = nowHour()
  const [query, setQuery] = useState('')
  const [city, setCity] = useState('all')
  const [openOnly, setOpenOnly] = useState(false)
  const [orderingOnly, setOrderingOnly] = useState(false)
  const [selectedId, setSelectedId] = useState(storeId ?? STORES[0].id)
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [geo, setGeo] = useState<GeoState>('idle')
  const [view, setView] = useState<'list' | 'map'>('list')

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    const list = STORES.map((store) => ({
      store,
      status: storeStatus(store, hour),
      km: coords ? distanceKm(coords, store) : null,
    })).filter(({ store, status }) => {
      if (city !== 'all' && store.city !== city) return false
      if (openOnly && !status.open) return false
      if (orderingOnly && !store.acceptingOrders) return false
      return !term || `${store.name} ${store.address} ${store.city} ${store.tagline} ${store.code}`.toLowerCase().includes(term)
    })
    if (coords) list.sort((a, b) => (a.km ?? 0) - (b.km ?? 0))
    return list
  }, [query, city, openOnly, orderingOnly, coords, hour])

  const selected = results.find((r) => r.store.id === selectedId) ?? results[0] ?? null
  const openCount = STORES.filter((s) => storeStatus(s, hour).open).length
  const hasFilters = !!query || city !== 'all' || openOnly || orderingOnly

  const locateMe = () => {
    if (!('geolocation' in navigator)) return setGeo('error')
    setGeo('locating')
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const here = { lat: pos.coords.latitude, lng: pos.coords.longitude }
        setCoords(here)
        setGeo('ok')
        setCity('all')
        const nearest = [...STORES].sort((a, b) => distanceKm(here, a) - distanceKm(here, b))[0]
        setSelectedId(nearest.id)
      },
      () => setGeo('error'),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    )
  }

  const resetFilters = () => {
    setQuery('')
    setCity('all')
    setOpenOnly(false)
    setOrderingOnly(false)
  }

  // StorePage owns store switching (and confirms before emptying the cart).
  const shopStore = (store: Store) => navigate(`/stores/${store.id}`)

  const selectStore = (id: string) => {
    setSelectedId(id)
    if (window.matchMedia('(max-width: 900px)').matches) setView('map')
  }

  return (
    <>
      <section className="sb-hero" aria-label="Our stores">
        <img className="sb-hero-img" src={meatStore} alt="Butcher shop counter with fresh cuts in chilled display cases" fetchPriority="high" />
        <div className="container sb-hero-inner">
          <p className="sb-hero-eyebrow">{STORES.length} neighbourhood counters</p>
          <h1>Our Stores</h1>
          <p className="sb-hero-sub">Find your nearest Iqbal Foods counter — fresh zabiha halal cuts, hand-prepared and ready for same-day pickup.</p>
          <div className="sb-hero-actions">
            <a href="#store-locator" className="sb-hero-btn is-primary">Find a store near you</a>
            <Link to="/shop" className="sb-hero-btn">Browse products</Link>
          </div>
          <ul className="sb-hero-facts">
            <li>100% Zabiha Halal</li>
            <li>Cut fresh daily</li>
            <li>Same-day pickup</li>
          </ul>
        </div>
      </section>

      <section className="sl container" id="store-locator" aria-label="Find a store">
        <header className="sl-head">
          <div>
            <p className="sl-eyebrow">Store locator</p>
            <h2>Find a store near you</h2>
          </div>
          <ul className="sl-stats" aria-label="Store summary">
            <li><strong>{STORES.length}</strong><span>Locations</span></li>
            <li><strong>{openCount}</strong><span>Open now</span></li>
            <li><strong>Same day</strong><span>Pickup</span></li>
          </ul>
        </header>

        <div className={`sl-shell is-${view}`}>
          <aside className="sl-side">
            <div className="sl-tools">
              <div className="sl-search">
                <IconSearch className="sl-search-icon" />
                <input
                  id="store-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by area, street or store name"
                  aria-label="Search stores"
                />
                {query && (
                  <button type="button" className="sl-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
                    <IconClose width={14} height={14} />
                  </button>
                )}
              </div>

              <button type="button" className={`sl-locate ${geo === 'ok' ? 'is-on' : ''}`} onClick={locateMe} disabled={geo === 'locating'}>
                <span className="sl-locate-icon" aria-hidden="true">{geo === 'locating' ? <span className="sl-spinner" /> : '◎'}</span>
                {geo === 'locating' ? 'Finding your location…' : geo === 'ok' ? 'Sorted by distance from you' : 'Use my current location'}
              </button>
              {geo === 'error' && <p className="sl-geo-error" role="alert">We couldn't get your location. Please allow location access or search by area.</p>}

              <div className="sl-chips" role="tablist" aria-label="Filter by city">
                {CITIES.map((c) => {
                  const count = c === 'all' ? STORES.length : STORES.filter((s) => s.city === c).length
                  return (
                    <button key={c} type="button" role="tab" aria-selected={city === c} className={`sl-chip ${city === c ? 'is-active' : ''}`} onClick={() => setCity(c)}>
                      {c === 'all' ? 'All' : c}<span>{count}</span>
                    </button>
                  )
                })}
              </div>

              <div className="sl-toggles">
                <label className="sl-toggle">
                  <input type="checkbox" checked={openOnly} onChange={(e) => setOpenOnly(e.target.checked)} />
                  <span className="sl-switch" aria-hidden="true" />Open now
                </label>
                <label className="sl-toggle">
                  <input type="checkbox" checked={orderingOnly} onChange={(e) => setOrderingOnly(e.target.checked)} />
                  <span className="sl-switch" aria-hidden="true" />Taking orders
                </label>
              </div>
            </div>

            <div className="sl-count">
              <span aria-live="polite"><strong>{results.length}</strong> {results.length === 1 ? 'store' : 'stores'} found</span>
              {hasFilters && <button type="button" onClick={resetFilters}>Clear filters</button>}
            </div>

            <ul className="sl-list">
              {results.length ? results.map(({ store, status, km }, i) => (
                <li key={store.id}>
                  <article
                    className={`sl-card ${selected?.store.id === store.id ? 'is-selected' : ''}`}
                    onClick={() => selectStore(store.id)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) selectStore(store.id) }}
                    tabIndex={0}
                    aria-label={`${store.name}, ${status.text}`}
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <div className="sl-card-media">
                      <img src={pic(store.slides[0].img, 240)} alt="" loading="lazy" />
                      <span className="sl-card-code">{store.code}</span>
                    </div>
                    <div className="sl-card-body">
                      <div className="sl-card-top">
                        <h3>{store.name}</h3>
                        {km != null && <span className="sl-km">{km < 10 ? km.toFixed(1) : Math.round(km)} km</span>}
                      </div>
                      <p className="sl-card-tag">{store.tagline}</p>
                      <p className="sl-card-addr"><IconPin width={13} height={13} />{store.address}</p>
                      <div className="sl-card-meta">
                        <span className={`sl-status ${status.open ? (status.closingSoon ? 'is-soon' : 'is-open') : 'is-closed'}`}>
                          <i aria-hidden="true" />{status.text}
                        </span>
                        <span className={`sl-pill ${store.acceptingOrders ? 'is-ok' : 'is-paused'}`}>
                          {store.acceptingOrders ? 'Taking orders' : 'Orders paused'}
                        </span>
                      </div>
                      <div className="sl-card-actions" onClick={(e) => e.stopPropagation()}>
                        <button type="button" className="sl-btn sl-btn-primary" onClick={() => shopStore(store)}>
                          {storeId === store.id ? 'Continue shopping' : 'Shop this store'}
                        </button>
                        <a className="sl-btn sl-btn-icon" href={telHref(store.phone)} aria-label={`Call ${store.name}`} title={store.phone}><IconPhone width={16} height={16} /></a>
                        <a className="sl-btn sl-btn-icon" href={mapsUrl(store)} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${store.name}`} title="Get directions"><IconPin width={16} height={16} /></a>
                      </div>
                    </div>
                  </article>
                </li>
              )) : (
                <li className="sl-empty">
                  <IconStore width={34} height={34} />
                  <strong>No stores match your filters</strong>
                  <span>Try a different area or clear your filters to see every location.</span>
                  <button type="button" className="sl-btn sl-btn-primary" onClick={resetFilters}>Show all stores</button>
                </li>
              )}
            </ul>
          </aside>

          <div className="sl-map">
            {selected ? (
              <>
                <iframe
                  key={selected.store.id}
                  title={`Map showing ${selected.store.name}`}
                  src={embedUrl(selected.store)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="sl-map-tabs" role="tablist" aria-label="Switch store on map">
                  {results.map(({ store }) => (
                    <button key={store.id} type="button" role="tab" aria-selected={selected.store.id === store.id} className={selected.store.id === store.id ? 'is-active' : ''} onClick={() => setSelectedId(store.id)}>
                      {store.code}
                    </button>
                  ))}
                </div>
                <div className="sl-map-card" key={`card-${selected.store.id}`}>
                  <img src={pic(selected.store.slides[0].img, 320)} alt={selected.store.slides[0].alt} />
                  <div className="sl-map-card-body">
                    <p className="sl-eyebrow">{selected.store.city}</p>
                    <h3>{selected.store.name}</h3>
                    <p className="sl-card-addr"><IconPin width={13} height={13} />{selected.store.address}</p>
                    <ul className="sl-map-facts">
                      <li><IconClock width={14} height={14} />{fmtH(selected.store.hours.open)} – {fmtH(selected.store.hours.close)} daily</li>
                      <li><IconPhone width={14} height={14} /><a href={telHref(selected.store.phone)}>{selected.store.phone}</a></li>
                      <li className={selected.store.acceptingOrders ? 'is-ok' : 'is-paused'}>
                        <IconCheck width={14} height={14} />{selected.store.acceptingOrders ? 'Accepting pickup orders' : 'New orders paused'}
                      </li>
                    </ul>
                    <div className="sl-map-card-actions">
                      <button type="button" className="sl-btn sl-btn-primary" onClick={() => shopStore(selected.store)}>Shop this store</button>
                      <a className="sl-btn sl-btn-ghost" href={mapsUrl(selected.store)} target="_blank" rel="noopener noreferrer">Directions</a>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="sl-map-empty"><IconPin width={30} height={30} /><span>No store selected</span></div>
            )}
          </div>

          <div className="sl-view-toggle" role="tablist" aria-label="Choose view">
            <button type="button" role="tab" aria-selected={view === 'list'} className={view === 'list' ? 'is-active' : ''} onClick={() => setView('list')}>List</button>
            <button type="button" role="tab" aria-selected={view === 'map'} className={view === 'map' ? 'is-active' : ''} onClick={() => setView('map')}>Map</button>
          </div>
        </div>

        <ul className="sl-trust">
          <li><span>✓</span><div><strong>100% Zabiha Halal</strong><small>Hand-slaughtered, certified at every counter</small></div></li>
          <li><span>✂</span><div><strong>Cut fresh to order</strong><small>Your weight, your size, by master butchers</small></div></li>
          <li><span>⏱</span><div><strong>Same-day pickup</strong><small>Choose a pickup window that suits you</small></div></li>
          <li><span>❄</span><div><strong>Sealed &amp; chilled</strong><small>Vacuum-packed and kept cold until you arrive</small></div></li>
        </ul>
      </section>
    </>
  )
}
