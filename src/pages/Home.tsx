import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { STORES } from '../data/stores'
import { ANIMALS, IMG, pic, type ImgSrc } from '../data/images'
import { PICKUP_WINDOWS, nowHour, roughClip, windowState } from '../lib/utils'
import Reveal from '../components/Reveal'
import { IconChevL, IconChevR, Tractor } from '../components/Art'
import { SectionTitle } from '../components/Shop'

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
  {
    title: 'Raised on open pasture',
    text: 'Grass-fed cattle from small family farms, cared for with patience and respect.',
    img: IMG.pasture,
    alt: 'Cattle grazing on green pasture beside a wooden farm fence',
    variant: 'full',
    cta: { label: 'Visit our farm', to: '/our-farm' },
  },
  {
    title: 'Cut exactly the way you like',
    text: 'Choose weight, cut size, cleaning and portions — no surprises at the counter.',
    img: IMG.filet,
    alt: 'Two thick-cut raw filet mignon steaks on slate with rosemary and sea salt',
    variant: 'plate',
    cta: { label: 'Place your order', to: '/shop' },
  },
]

function Hero() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = useCallback((n: number) => setI((n + SLIDES.length) % SLIDES.length), [])

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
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
      <div className="hero-controls">
        <button className="icon-btn" onClick={() => go(i - 1)} aria-label="Previous slide"><IconChevL /></button>
        <div className="hero-dots">
          {SLIDES.map((s, n) => (
            <button key={s.title} className={n === i ? 'active' : ''} onClick={() => go(n)} aria-label={`Go to slide ${n + 1}`} aria-current={n === i} />
          ))}
        </div>
        <button className="hero-next" onClick={() => go(i + 1)} aria-label="Next slide">
          Next <IconChevR width={14} />
        </button>
      </div>
    </section>
  )
}

function Story() {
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

function FarmTeaser() {
  const stats = [
    { v: '100%', l: 'Pasture-raised & grass-fed' },
    { v: '12', l: 'Family partner farms' },
    { v: '<48h', l: 'From farm to our chillers' },
  ]
  return (
    <section className="farm-teaser" style={{ backgroundImage: `url(${pic(IMG.pasture, 2000)})` }}>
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

const CAT_CARDS: { key: string; to: string; img: string; alt: string; name: string }[] = [
  { key: 'beef', to: '/shop?c=beef', img: ANIMALS.cow, alt: 'Hereford cow', name: 'Beef Steak' },
  { key: 'lamb', to: '/shop?c=lamb-goat&q=lamb', img: ANIMALS.sheep, alt: 'Sheep', name: 'Lamb' },
  { key: 'goat', to: '/shop?c=lamb-goat&q=goat', img: ANIMALS.goat, alt: 'Goat', name: 'Goat' },
  { key: 'poultry', to: '/shop?c=poultry', img: ANIMALS.hen, alt: 'Hen', name: 'Poultry' },
]

function Categories() {
  return (
    <section className="categories container" aria-label="Shop by category">
      {CAT_CARDS.map((c, n) => (
        <Reveal key={c.key} delay={n * 90}>
          <Link to={c.to} className="cat-card">
            <img className="cat-img" src={c.img} alt={c.alt} loading="lazy" width={400} height={400} />
            <span className="cat-panel">
              <strong>{c.name}</strong>
              <span className="cat-link">Shop now →</span>
            </span>
          </Link>
        </Reveal>
      ))}
    </section>
  )
}

function BlockToBox() {
  const steps = [
    { n: 1, t: 'Cut to order', d: 'Our bone-in and boneless cuts are cut to your requirements by our skilled butchers.', img: IMG.butcher },
    { n: 2, t: 'Package with care', d: 'Every order is weighed, labelled and portioned into the packs you selected.', img: IMG.packing },
    { n: 3, t: 'Delivered fresh', d: 'Sealed packs wait in our chillers until your pickup window. Pay in store — no card online.', img: IMG.vacuumPacks },
  ]
  return (
    <section className="block-box">
      <div className="container block-box-grid">
        <Reveal>
          <h2>From block to box to you</h2>
        </Reveal>
        {steps.map((s, n) => (
          <Reveal key={s.n} className="bb-step" delay={n * 120}>
            <div className="bb-img"><img src={pic(s.img, 500)} alt="" loading="lazy" /></div>
            <span className="bb-num" aria-hidden="true">{s.n}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </Reveal>
        ))}
      </div>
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
        <SectionTitle kicker="How it works" title="Order ahead in four easy steps" sub="Simple, honest and ready when you are." />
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

function StoresPreview() {
  const { setStore, storeId, toast, cart } = useApp()
  const nav = useNavigate()
  const hour = nowHour()
  return (
    <section className="stores-preview" id="stores">
      <div className="container">
        <SectionTitle kicker="Our stores" title="Our Stores" sub="Same trusted butchers, closer to home." />
        <div className="store-cards">
          {STORES.map((s, n) => {
            const openNow = hour >= s.hours.open && hour < s.hours.close
            const nextWin = PICKUP_WINDOWS.find((w) => windowState(w, hour) === 'open')
            return (
              <Reveal key={s.id} delay={n * 80}>
                <article className={`store-card ${storeId === s.id ? 'selected' : ''}`} tabIndex={0}>
                  <h3>{s.name}</h3>
                  <p className="muted">{s.address}</p>
                  <div className="store-card-preview">
                    <span className={`dot ${openNow ? 'ok' : 'off'}`}>{openNow ? 'Open now' : 'Closed now'}</span>
                    <span>Hours {s.hours.open}:00 – {s.hours.close}:00</span>
                    <span>
                      {!s.acceptingOrders ? 'Orders paused' : nextWin ? `Next pickup: ${nextWin.label}` : 'No pickup windows left today'}
                    </span>
                  </div>
                  <button
                    className="btn btn-sm btn-navy"
                    onClick={() => {
                      if (s.id !== storeId && cart.length && !window.confirm('Changing store will empty your cart. Continue?')) return
                      setStore(s.id)
                      toast(`You're now shopping at ${s.name}.`, 'success')
                      nav('/shop')
                    }}
                  >
                    {storeId === s.id ? 'Shop this store' : 'Select store'}
                  </button>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Categories />
      <StoresPreview />
      <FarmTeaser />
      <BlockToBox />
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
