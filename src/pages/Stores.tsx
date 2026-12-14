import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { STORES } from '../data/stores'
import { IMG, pic } from '../data/images'
import { PICKUP_WINDOWS, nowHour, windowState } from '../lib/utils'
import { PageBanner } from '../components/Shop'
import Reveal from '../components/Reveal'
import { IconClock, IconPhone, IconPin } from '../components/Art'

export default function Stores() {
  const { storeId } = useApp()
  const navigate = useNavigate()
  const hour = nowHour()
  return (
    <>
      <PageBanner title="Our Stores" sub="Choose a location to see its products, hours and pickup times." image={IMG.pasture} />
      <section className="container page-pad stores-page">
        <div className="store-cards large">
          {STORES.map((s, n) => {
            const openNow = hour >= s.hours.open && hour < s.hours.close
            const left = PICKUP_WINDOWS.filter((w) => windowState(w, hour) === 'open')
            return (
              <Reveal key={s.id} delay={n * 80}>
                <article
                  className={`store-card with-cover ${storeId === s.id ? 'selected' : ''}`}
                  role="link"
                  tabIndex={0}
                  aria-label={`Visit ${s.name} store`}
                  onClick={(event) => {
                    if ((event.target as HTMLElement).closest('a, button')) return
                    navigate(`/stores/${s.id}`)
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      navigate(`/stores/${s.id}`)
                    }
                  }}
                >
                  <Link to={`/stores/${s.id}`} className="store-cover" tabIndex={-1} aria-hidden="true">
                    <img src={pic(s.slides[0].img, 900)} alt="" loading="lazy" />
                    <span className="store-cover-tag">{s.productIds.length} products</span>
                  </Link>
                  <div className="store-card-body">
                    <div className="store-card-top">
                      <h2><Link to={`/stores/${s.id}`}>{s.name}</Link></h2>
                      {storeId === s.id && <span className="tag tag-ok">Your store</span>}
                      {!s.acceptingOrders && <span className="tag tag-warn">Orders paused</span>}
                    </div>
                    <p className="store-tagline">{s.tagline}</p>
                    <p><IconPin width={15} /> {s.address}</p>
                    <p><IconPhone width={15} /> {s.phone}</p>
                    <p><IconClock width={15} /> Open {s.hours.open}:00 – {s.hours.close}:00 · <span className={`dot ${openNow ? 'ok' : 'off'}`}>{openNow ? 'Open now' : 'Closed'}</span></p>
                    <div className="store-card-preview">
                      <span><strong>{left.length}</strong> pickup window{left.length === 1 ? '' : 's'} left today</span>
                      {left[0] && <span>Next: {left[0].label}</span>}
                    </div>
                    <Link to={`/stores/${s.id}`} className="btn btn-navy btn-sm">Visit store →</Link>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>
    </>
  )
}
