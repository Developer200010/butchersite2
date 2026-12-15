import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { STORES } from '../data/stores'
import { IMG, pic, type ImgSrc } from '../data/images'
import { PICKUP_WINDOWS, nowHour, windowState } from '../lib/utils'
import Reveal from '../components/Reveal'
import { IconBag, IconCheck, IconChevL, IconChevR, IconClock, IconPhone, IconPin, Tractor } from '../components/Art'
import { SectionTitle } from '../components/Shop'
import { HOME_TILES, tileImage } from '../data/categories'

type Slide = {
  title: string
  text: string
  img: ImgSrc
  alt: string
  variant: 'full' | 'plate'
  cta?: { label: string; to: string }
}

const SLIDES: Slide[] = [
  {
    title: 'From our farm to your fork',
    text: 'Special holiday products now available for pick-up! Fresh halal cuts, ready the same day.',
    img: IMG.heroFlatlay,
    alt: 'Cubed beef on a white plate beside fresh mince, garlic and herbs on a rustic wooden table',
    variant: 'full',
  },
]

function Hero() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = useCallback((n: number) => setI((n + SLIDES.length) % SLIDES.length), [])

  useEffect(() => {
    if (SLIDES.length < 2 || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setI((x) => (x + 1) % SLIDES.length), 6500)
    return () => window.clearInterval(t)
  }, [paused])

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Featured"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {SLIDES.map((s, n) => (
        <div
          key={s.title}
          className={`hero-slide hero-slide-${s.variant} ${n === i ? 'is-active' : ''}`}
          role="group"
          aria-roledescription="slide"
          aria-label={`${n + 1} of ${SLIDES.length}`}
          aria-hidden={n !== i}
        >
          {s.variant === 'full' ? (
            <div className="hero-bg">
              <img src={pic(s.img, 2000)} alt={s.alt} fetchPriority={n === 0 ? 'high' : 'auto'} />
            </div>
          ) : (
            <>
              <Tractor className="hero-tractor" />
              <span className="hero-spice s1" aria-hidden="true" />
              <span className="hero-spice s2" aria-hidden="true" />
              <div className="hero-plate">
                <img src={pic(s.img, 1200)} alt={s.alt} />
              </div>
            </>
          )}
          <div className="container hero-inner">
            <div className="maroon-box">
              <h1>{s.title}</h1>
              <p>{s.text}</p>
              <Link to={s.cta?.to ?? '/stores'} className="btn btn-light" tabIndex={n === i ? 0 : -1}>
                {s.cta?.label ?? 'Go to store'}
              </Link>
            </div>
            <svg className="stamp" viewBox="0 0 120 120" aria-hidden="true">
              <path id={`stamp-${n}`} d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" fill="none" />
              <text>
                <textPath href={`#stamp-${n}`}>FRESH FROM FARM · HAND CUT DAILY · 100% HALAL ·</textPath>
              </text>
            </svg>
          </div>
        </div>
      ))}
      {SLIDES.length > 1 && <div className="hero-controls">
        <button className="icon-btn" onClick={() => go(i - 1)} aria-label="Previous slide"><IconChevL /></button>
        <div className="hero-dots">
          {SLIDES.map((s, n) => (
            <button key={s.title} className={n === i ? 'active' : ''} onClick={() => go(n)} aria-label={`Go to slide ${n + 1}`} aria-current={n === i} />
          ))}
        </div>
        <button className="hero-next" onClick={() => go(i + 1)} aria-label="Next slide">
          Next <IconChevR width={14} />
        </button>
      </div>}
    </section>
  )
}

/* function Story() {
  const left = useMemo(() => roughClip(3, 4), [])
  const right = useMemo(() => roughClip(11, 2.6), [])
  return (
    <section className="story" id="story">
      <div className="story-img story-img-left" style={{ clipPath: left }}>
        <img src={pic(IMG.pasture, 900)} alt="" loading="lazy" />
      </div>
      <Reveal className="story-text" from="up">
        <p className="kicker">Our Methods</p>
        <h2>Pasture-Raised Promise</h2>
        <p className="script">Animal welfare is of the utmost importance to us.</p>
        <p>
          That's why we only work with farms and processors that share our passion for good animal husbandry. We
          promise every animal that comes into our shops has been raised on the lush pastures of small Ontario
          farms, given a diverse, natural diet, and raised without added hormones or antibiotics. Every cut is
          hand-slaughtered to strict zabiha standards.
        </p>
        <Link to="/our-farm" className="btn btn-outline">Meet our farmers</Link>
      </Reveal>
      <Reveal className="story-img story-img-right" from="right" style={{ clipPath: right }}>
        <img src={pic(IMG.cowsClose, 1400)} alt="Hereford cattle grazing on pasture" loading="lazy" />
      </Reveal>
    </section>
  )
}

} */

/* function FarmTeaser() {
  const stats = [
    { v: '100%', l: 'Pasture-raised & grass-fed' },
    { v: '12', l: 'Family partner farms' },
    { v: '<48h', l: 'From farm to our chillers' },
  ]
  return (
    <section className="farm-teaser" style={{ backgroundImage: `url(${farmParallax})` }}>
      <div className="container farm-teaser-inner">
        <Reveal className="farm-teaser-card" from="up">
          <div className="ft-head">
            <p className="kicker">Our Farm</p>
            <h2>Where every cut begins</h2>
            <p className="script">Open fields, clean water and unhurried days.</p>
            <ul className="farm-stats">
              {stats.map((s) => (
                <li key={s.l}>
                  <strong>{s.v}</strong>
                  <span>{s.l}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="ft-text">
            <p>
              Walk through how our animals are raised — from the pastures they graze on and the care they receive
              every day, to humane zabiha processing and the butcher's block.
            </p>
            <Link to="/our-farm" className="btn btn-maroon">Take the farm tour</Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

} */

function Categories() {
  return (
    <section className="cook container" aria-labelledby="cook-title">
      <div className="cook-head">
        <h2 id="cook-title">What's cooking today?</h2>
        <p>Freshest halal meats and much more!</p>
      </div>
      <ul className="cook-grid">
        {HOME_TILES.map((t, n) => (
          <li key={t.slug}>
            <Reveal delay={(n % 6) * 60}>
              <Link to={`/category/${t.slug}`} className="cook-tile">
                <span className={`plate is-${t.rim ?? 'dark'}`}>
                  {t.tag && <span className={`plate-tag is-${t.tag.toLowerCase()}`}>{t.tag}</span>}
                  <img src={pic(tileImage(t), 320)} alt="" loading="lazy" width={160} height={160} />
                </span>
                <span className="cook-name">{t.name}</span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}

function HowItWorks() {
  const hour = nowHour()
  const nextWin = PICKUP_WINDOWS.find((w) => windowState(w, hour) === 'open')
  const steps = [
    {
      n: '01',
      t: 'Select a store',
      chip: `${STORES.length} locations across the GTA`,
      img: IMG.butcher,
      alt: 'Butcher preparing fresh cuts at the store counter',
    },
    {
      n: '02',
      t: 'Configure your cut',
      chip: 'Weight · Cut · Cleaning · Packs',
      img: IMG.chuckCubes,
      alt: 'Cubed raw beef on slate with rosemary',
    },
    {
      n: '03',
      t: 'Choose a pickup time',
      chip: nextWin ? `Next window: ${nextWin.label}` : 'Six windows, 10 AM – 10 PM',
      img: IMG.packing,
      alt: 'An order being packed into an insulated box',
    },
    {
      n: '04',
      t: 'Track & collect',
      chip: 'SMS updates · Pay in store',
      img: IMG.vacuumPacks,
      alt: 'Vacuum-sealed labelled steaks ready for pickup',
    },
  ]
  return (
    <section className="how" id="how">
      <div className="container">
        <SectionTitle title="How it works" sub="Simple, honest and ready when you are." />
        <ol className="how-steps">
          {steps.map((s, n) => (
            <Reveal as="li" key={s.n} className="how-step-item" delay={n * 120}>
              <div className="how-medallion">
                <img src={pic(s.img, 500)} alt={s.alt} loading="lazy" />
                <span className="how-num" aria-hidden="true">{s.n}</span>
              </div>
              <h3>{s.t}</h3>
              <span className="how-chip">{s.chip}</span>
            </Reveal>
          ))}
        </ol>
        <Reveal className="how-cta">
          <Link to="/stores" className="btn btn-maroon">Start your order</Link>
        </Reveal>
      </div>
    </section>
  )
}

const fmtHour = (h: number) => `${h % 12 || 12}${h >= 12 ? 'pm' : 'am'}`

function StoresPreview() {
  const { setStore, storeId, toast, cart } = useApp()
  const nav = useNavigate()
  const hour = nowHour()

  const shopAt = (id: string, name: string) => {
    if (id !== storeId && cart.length && !window.confirm('Changing store will empty your cart. Continue?')) return
    if (id !== storeId) {
      setStore(id)
      toast(`You're now shopping at ${name}.`, 'success')
    }
    nav('/shop')
  }

  return (
    <section className="stores-preview" id="stores">
      <div className="container">
        <SectionTitle title="Popular Stores" sub="Pick a store to see what's fresh and ready for pickup today." />
        <div className="hs-grid">
          {STORES.map((s, n) => {
            const openNow = hour >= s.hours.open && hour < s.hours.close
            const closingSoon = openNow && s.hours.close - hour <= 1
            const nextWin = PICKUP_WINDOWS.find((w) => windowState(w, hour) === 'open')
            const mine = storeId === s.id
            const status = !openNow ? 'is-closed' : closingSoon ? 'is-soon' : 'is-open'
            return (
              <Reveal key={s.id} delay={n * 80}>
                <article className={`hs-card ${mine ? 'is-mine' : ''}`}>
                  <Link to={`/stores/${s.id}`} className="hs-media" aria-label={`View ${s.name}`}>
                    <img src={pic(s.slides[0].img, 800)} alt={s.slides[0].alt} loading="lazy" />
                    <span className={`hs-status ${status}`}>
                      <i aria-hidden="true" />
                      {!openNow ? 'Closed' : closingSoon ? 'Closing soon' : 'Open now'}
                    </span>
                    {mine && <span className="hs-mine"><IconCheck width={12} height={12} />Your store</span>}
                    <span className="hs-title">
                      <small>{s.tagline}</small>
                      <strong>{s.name}</strong>
                    </span>
                  </Link>

                  <ul className="hs-info">
                    <li><IconPin width={15} height={15} /><span>{s.address}</span></li>
                    <li><IconClock width={15} height={15} /><span>{fmtHour(s.hours.open)} – {fmtHour(s.hours.close)} daily</span></li>
                    <li className={s.acceptingOrders && nextWin ? 'is-ok' : 'is-warn'}>
                      <IconBag width={15} height={15} />
                      <span>{!s.acceptingOrders ? 'Online orders paused' : nextWin ? `Next pickup ${nextWin.label}` : 'Pickup resumes tomorrow'}</span>
                    </li>
                  </ul>

                  <div className="hs-actions">
                    <button
                      type="button"
                      className={`hs-btn ${mine ? 'is-primary' : ''}`}
                      onClick={() => shopAt(s.id, s.name)}
                      disabled={!s.acceptingOrders}
                    >
                      {!s.acceptingOrders ? 'Unavailable' : mine ? 'Continue shopping' : 'Shop here'}
                    </button>
                    <a className="hs-icon" href={`tel:${s.phone.replace(/\D/g, '')}`} aria-label={`Call ${s.name}`} title={s.phone}>
                      <IconPhone width={16} height={16} />
                    </a>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
        <div className="hs-more">
          <Link to="/stores" className="hs-all">View all stores & map <IconChevR width={14} height={14} /></Link>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <StoresPreview />
      <Categories />
      <HowItWorks />
      <section className="cta-band" style={{ backgroundImage: `linear-gradient(90deg, rgba(20,28,46,.9), rgba(20,28,46,.55)), url(${pic(IMG.grillSteak, 1600)})` }}>
        <div className="container">
          <Reveal>
            <h2>Ready when you are.</h2>
            <p>Pick your store, build your order, and collect it fresh today.</p>
            <div className="cta-actions">
              <Link to="/shop" className="btn btn-maroon">Start ordering</Link>
              <Link to="/stores" className="btn btn-outline-light">Find a store</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
