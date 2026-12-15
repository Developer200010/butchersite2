import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent as ReactMouseEvent, type ReactNode, type TouchEvent as ReactTouchEvent } from 'react'
import { Link } from 'react-router-dom'
import { FAMILIES, FARM_GALLERY, FARM_STEPS, IMG, pic, type ImgSrc } from '../data/images'
import { roughClip } from '../lib/utils'
import Reveal from '../components/Reveal'
import { Squiggle, Tractor } from '../components/Art'
import { SectionTitle } from '../components/Shop'

/* ---------- small line icons for practices ---------- */
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
const Ico = ({ d }: { d: string }) => (
  <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
    <path d={d} {...stroke} />
  </svg>
)
const ICONS = {
  grass: 'M6 40h36M12 40c0-10 2-18 6-24M18 40c0-8 4-14 10-18M26 40c0-12-4-20-10-26M32 40c0-9 3-15 9-19M36 40c-1-6-4-11-8-14',
  drop: 'M24 6c8 10 13 17 13 23a13 13 0 0 1-26 0c0-6 5-13 13-23zM18 30a6 6 0 0 0 6 6',
  leaf: 'M10 38C10 20 22 10 40 8c0 18-10 30-28 30zM10 38l16-16',
  heart: 'M24 40S8 30 8 18a8 8 0 0 1 16-3 8 8 0 0 1 16 3c0 12-16 22-16 22z',
  shield: 'M24 6l15 6v10c0 10-7 17-15 20-8-3-15-10-15-20V12zM17 24l5 5 9-10',
  temp: 'M20 8a4 4 0 0 1 8 0v20a8 8 0 1 1-8 0zM24 16v16M32 12h6M32 18h4M32 24h6',
}

const PRACTICES: { icon: keyof typeof ICONS; t: string; d: string }[] = [
  { icon: 'grass', t: 'Grass-fed on open pasture', d: 'Our cattle and sheep graze freely from spring to late autumn on rotated paddocks.' },
  { icon: 'leaf', t: 'No added hormones', d: 'Animals grow at a natural pace. Nothing is added to speed things up.' },
  { icon: 'drop', t: 'Clean water, always', d: 'Fresh spring and well water is available in every paddock, all year round.' },
  { icon: 'heart', t: 'Low-stress handling', d: 'Quiet, patient stockmanship — no prods, no shouting, no rushing.' },
  { icon: 'shield', t: 'Certified zabiha halal', d: 'Processed at a certified halal, government-inspected facility, by hand, with the tasmiyah.' },
  { icon: 'temp', t: 'Unbroken cold chain', d: 'Kept below 4°C from processing to our chillers, and right up to your pickup.' },
]

type Step = { n: string; t: string; sub: string; d: string; img?: ImgSrc; art?: ReactNode; alt?: string }
const JOURNEY: Step[] = [
  {
    n: '01',
    t: 'Born & raised on pasture',
    sub: 'Spring to autumn, in the open',
    d: 'Calves and lambs stay with their mothers and grow up on wide, rotated pastures across small Ontario family farms. Rotational grazing keeps the grass healthy and the soil rich.',
    img: FARM_STEPS[0],
    alt: 'Hereford and black cattle grazing on rolling green pasture beside a wooden fence',
  },
  {
    n: '02',
    t: 'Daily care from our farmers',
    sub: 'Every animal, every day',
    d: 'Our farmers walk the herd each morning and evening — checking health, water and shelter. Vets visit regularly, and sick animals are treated, never ignored.',
    img: FARM_STEPS[1],
    alt: 'A farmer gently checking on a cow and her calf in the pasture beside an open shed',
  },
  {
    n: '03',
    t: 'A natural, seasonal diet',
    sub: 'Grass in summer, hay in winter',
    d: 'Fresh grass and clover through the growing season, and sweet, sun-dried hay from the same fields through the cold months. No animal by-products, ever.',
    img: FARM_STEPS[2],
    alt: 'Cattle and sheep eating fresh hay from a feeder while a tractor moves a round bale behind them',
  },
  {
    n: '04',
    t: 'Humane zabiha processing',
    sub: 'Respect to the very end',
    d: 'Animals travel short distances to a certified halal, government-inspected facility. Each is handled calmly and slaughtered by hand according to zabiha principles.',
    img: FARM_STEPS[3],
    alt: 'A farmer calmly leading a Hereford cow through a clean, straw-bedded barn',
  },
  {
    n: '05',
    t: 'Cut on our butcher block',
    sub: 'Skilled hands, in store',
    d: 'Whole primals arrive at our stores, where our butchers break them down and cut every order to your chosen weight, size and cleaning.',
    img: IMG.butcher,
    alt: 'Butcher slicing fresh steaks on a wooden block with a cleaver',
  },
  {
    n: '06',
    t: 'Sealed, chilled & ready',
    sub: 'Waiting for your pickup',
    d: 'Your cuts are vacuum-sealed, labelled and kept cold until your pickup window — so they reach your kitchen as fresh as the day they were cut.',
    img: IMG.vacuumPacks,
    alt: 'Vacuum-sealed labelled steaks on butcher paper next to a kraft box',
  },
]

const SEASONS = [
  { id: 'spring', name: 'Spring', t: 'New life on the farm', d: 'Calving and lambing season. Mothers and young stay close in sheltered paddocks before moving out to fresh spring grass.', tip: 'Best for: tender spring lamb' },
  { id: 'summer', name: 'Summer', t: 'Long days on green grass', d: 'The herd rotates through paddocks every few days, grazing on clover-rich pasture with shade trees and fresh water nearby.', tip: 'Best for: grass-fed steaks for the grill' },
  { id: 'autumn', name: 'Autumn', t: 'Harvest & hay making', d: 'Fields are cut and baled for winter. Animals finish on the last of the season’s grass for a deeper, richer flavour.', tip: 'Best for: roasts & slow-cooked curries' },
  { id: 'winter', name: 'Winter', t: 'Warm barns, sweet hay', d: 'Animals move into open, well-bedded barns with free access to outdoor yards, eating hay harvested from the same farms.', tip: 'Best for: nihari, haleem & stews' },
]

// Placeholder partner profiles — confirm real farm names and details with the client before launch.
const FARMS = [
  {
    name: 'Maple Ridge Farm',
    family: 'The Thompson family',
    where: 'Grey County, ON',
    what: 'Grass-fed beef',
    since: 2014,
    img: FAMILIES.beef,
    alt: 'Three generations of the Thompson family standing by a fence with grazing cattle and a red barn behind them',
    quote: 'Three generations, one simple rule: the herd eats first.',
  },
  {
    name: 'Hillcrest Pastures',
    family: 'The Brooks family',
    where: 'Wellington County, ON',
    what: 'Goat & lamb',
    since: 2017,
    img: FAMILIES.goat,
    alt: 'The Brooks family by a wooden fence holding a young goat, with sheep and a grey barn in the background',
    quote: 'Our kids name every kid goat — that tells you how we raise them.',
  },
  {
    name: 'Cedar Creek Farm',
    family: 'The Miller family',
    where: 'Huron County, ON',
    what: 'Free-run poultry',
    since: 2019,
    img: FAMILIES.poultry,
    alt: 'The Miller family outside their barn, their daughter holding a hen while chickens roam the grass',
    quote: 'Our hens roam the yard from sunrise to sunset.',
  },
  {
    name: 'Willow Bend Farm',
    family: 'The Hughes family',
    where: 'Perth County, ON',
    what: 'Pasture-raised lamb',
    since: 2021,
    img: FAMILIES.lamb,
    alt: 'The Hughes family leaning on a farm gate with sheep grazing in the pasture behind them',
    quote: 'Rotational grazing keeps our flock healthy and our soil rich.',
  },
]

const FAQ = [
  { q: 'Is all of your meat zabiha halal?', a: 'Yes. Every animal is processed at a certified halal facility and slaughtered by hand according to zabiha principles. Certificates are available in store on request.' },
  { q: 'What does "pasture-raised" mean for your animals?', a: 'Our animals spend the growing season outdoors on pasture with room to roam, and are housed in open, well-bedded barns with outdoor access during winter.' },
  { q: 'Are hormones or routine antibiotics used?', a: 'No added hormones are used. Antibiotics are only given by a vet to treat a sick animal — never routinely — and treated animals follow strict withdrawal periods.' },
  { q: 'Can I visit one of the farms?', a: 'We host a small number of family farm days each summer. Ask at your nearest Iqbal Foods store to join the list.' },
]

const GALLERY_COPY = [
  ['Morning pasture', 'Open fields, fresh air and room to roam.'],
  ['The herd', 'Healthy animals raised with patience and care.'],
  ['Cut by hand', 'Skilled butchers prepare every order in store.'],
  ['Farm-to-table', 'A closer look at the people behind your food.'],
  ['Packed with care', 'Sealed, labelled and ready for pickup.'],
  ['Quality you can see', 'Simple ingredients and honest preparation.'],
  ['Life on the farm', 'The everyday rhythm of responsible farming.'],
  ['Family-run farms', 'Small partners who know every animal.'],
  ['A better beginning', 'Good meat starts long before the butcher block.'],
] as const

function FarmGallery() {
  const total = FARM_GALLERY.length
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const thumbsRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)

  const move = (direction: number) => setActive((current) => (current + direction + total) % total)

  // Keep the active thumbnail centred inside its own strip (never scrolls the page).
  useEffect(() => {
    const list = thumbsRef.current
    const thumb = list?.children[active] as HTMLElement | undefined
    if (!list || !thumb) return
    const vertical = getComputedStyle(list).flexDirection === 'column'
    list.scrollTo(vertical
      ? { top: thumb.offsetTop - (list.clientHeight - thumb.offsetHeight) / 2, behavior: 'smooth' }
      : { left: thumb.offsetLeft - (list.clientWidth - thumb.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  // Preload neighbours so next/previous feels instant.
  useEffect(() => {
    ;[1, -1].forEach((step) => { new Image().src = FARM_GALLERY[(active + step + total) % total] })
  }, [active, total])

  useEffect(() => {
    if (!lightbox) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(false)
      if (event.key === 'ArrowRight') move(1)
      if (event.key === 'ArrowLeft') move(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox])

  const swipe = {
    onTouchStart: (event: ReactTouchEvent) => { touchX.current = event.touches[0].clientX },
    onTouchEnd: (event: ReactTouchEvent) => {
      if (touchX.current === null) return
      const dx = event.changedTouches[0].clientX - touchX.current
      touchX.current = null
      if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1)
    },
  }
  const onViewerKey = (event: ReactKeyboardEvent) => {
    if (lightbox) return
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
  }
  const stop = (fn: () => void) => (event: ReactMouseEvent) => { event.stopPropagation(); fn() }

  const [title, description] = GALLERY_COPY[active]
  const counter = `${String(active + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
  return (
    <section className="farm-gallery-section" aria-labelledby="farm-gallery-title">
      <div className="container">
        <div className="farm-gallery-heading">
          <div>
            <p className="kicker">A closer look</p>
            <h2 id="farm-gallery-title">Life behind the label</h2>
          </div>
          <p>Browse the farms, people and careful hands behind every Iqbal Foods order.</p>
        </div>
        <div className="farm-gallery-viewer" onKeyDown={onViewerKey} aria-roledescription="carousel">
          <div className="gallery-main" onClick={() => setLightbox(true)} {...swipe}>
            <img key={active} src={FARM_GALLERY[active]} alt={title} draggable={false} />
            <span className="gallery-badge" aria-live="polite">{counter}</span>
            <button className="gallery-zoom" onClick={stop(() => setLightbox(true))} aria-label={`Open ${title} in full screen`}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" {...stroke} strokeWidth={1.8} /></svg>
            </button>
            <button className="gallery-arrow prev" onClick={stop(() => move(-1))} aria-label="Previous gallery image">‹</button>
            <button className="gallery-arrow next" onClick={stop(() => move(1))} aria-label="Next gallery image">›</button>
            <span key={`c${active}`} className="gallery-main-caption"><strong>{title}</strong><span>{description}</span></span>
          </div>
          <div className="gallery-thumbs" ref={thumbsRef} role="tablist" aria-label="Farm gallery images">
            {FARM_GALLERY.map((image, index) => (
              <button
                key={image}
                className={index === active ? 'active' : ''}
                role="tab"
                aria-selected={index === active}
                aria-label={`View ${GALLERY_COPY[index][0]}`}
                onClick={() => setActive(index)}
              >
                <img src={image} alt="" loading="lazy" draggable={false} />
                <span>{String(index + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
          <div className="gallery-controls">
            <span className="gallery-count">{counter}</span>
            <div className="gallery-progress" aria-hidden="true">
              <span style={{ width: `${((active + 1) / total) * 100}%` }} />
            </div>
            <div className="gallery-nav">
              <button onClick={() => move(-1)} aria-label="Previous gallery image">←</button>
              <button onClick={() => move(1)} aria-label="Next gallery image">→</button>
            </div>
          </div>
        </div>
      </div>
      {lightbox && (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={`${title} photo`} onClick={() => setLightbox(false)} {...swipe}>
          <span className="gallery-lightbox-count">{counter}</span>
          <button ref={closeRef} className="gallery-close" onClick={() => setLightbox(false)} aria-label="Close gallery">×</button>
          <button className="gallery-lightbox-arrow prev" onClick={stop(() => move(-1))} aria-label="Previous image">←</button>
          <figure key={active} onClick={(event) => event.stopPropagation()}>
            <img src={FARM_GALLERY[active]} alt={title} draggable={false} />
            <figcaption><strong>{title}</strong><span>{description}</span></figcaption>
          </figure>
          <button className="gallery-lightbox-arrow next" onClick={stop(() => move(1))} aria-label="Next image">→</button>
        </div>
      )}
    </section>
  )
}

/** Grows the journey line as the user scrolls through it. */
function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setP(1)
      return
    }
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const vh = window.innerHeight
        setP(Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height)))
      })
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])
  return [ref, p] as const
}

export default function Farm() {
  const [season, setSeason] = useState(SEASONS[1].id)
  const s = SEASONS.find((x) => x.id === season)!
  const [lineRef, progress] = useScrollProgress<HTMLOListElement>()
  const clipA = useMemo(() => roughClip(21, 3), [])
  const clipB = useMemo(() => roughClip(5, 3), [])

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="farm-hero">
        <div className="farm-hero-bg" aria-hidden="true">
          <img src={pic(IMG.farmC, 2000)} alt="" />
        </div>
        <div className="container farm-hero-inner">
          <div className="maroon-box">
            <p className="kicker light">Our Farm</p>
            <h1>Where every cut begins</h1>
            <p>Open pastures, patient farmers and honest food. Take a walk through how our animals are raised — from field to your fork.</p>
            <a href="#journey" className="btn btn-light">Start the tour</a>
          </div>
        </div>
      </section>

      {/* ---------- Intro ---------- */}
      {false && <section className="farm-intro container">
        <Reveal className="farm-intro-text" from="left">
          <Squiggle className="squiggle-left" />
          <p className="kicker">Meet the herd</p>
          <h2>Small farms. Big respect.</h2>
          <p className="script">Good meat starts long before the butcher's block.</p>
          <p>
            We partner with a handful of family farms within a few hours of our stores. They raise animals the
            slow, traditional way — outdoors, on grass, with names for the matriarchs and a vet on speed dial. We
            visit every farm, know every farmer, and only buy from people whose care we'd trust with our own
            family's table.
          </p>
          <div className="farm-intro-facts">
            <div><strong>12</strong><span>Partner farms</span></div>
            <div><strong>3 hrs</strong><span>Max. distance to our stores</span></div>
            <div><strong>0</strong><span>Feedlots, ever</span></div>
          </div>
        </Reveal>
        <Reveal className="farm-intro-img" from="right" style={{ clipPath: clipA }}>
          <img src={pic(IMG.cowsClose, 1400)} alt="A Hereford cow with a black cow standing on green pasture" loading="lazy" />
        </Reveal>
        <Tractor className="farm-intro-tractor" />
      </section>}

      {/* ---------- Journey ---------- */}
      <section className="farm-journey" id="journey">
        <div className="container">
          <SectionTitle kicker="From pasture to pickup" title="The Farm Journey" sub="Six steps, one promise." />
          <ol className="journey" ref={lineRef} style={{ '--progress': progress } as CSSProperties}>
            {JOURNEY.map((j, n) => (
              <li key={j.n} className={`journey-step ${n % 2 ? 'flip' : ''}`}>
                <span className="journey-dot" aria-hidden="true" />
                <Reveal className="journey-media" from={n % 2 ? 'left' : 'right'}>
                  {j.img ? (
                    <img src={pic(j.img, 1000)} alt={j.alt ?? ''} loading="lazy" />
                  ) : (
                    <div className="journey-art">{j.art}</div>
                  )}
                </Reveal>
                <Reveal className="journey-text" from={n % 2 ? 'right' : 'left'} delay={100}>
                  <span className="journey-n">{j.n}</span>
                  <h3>{j.t}</h3>
                  <p className="script">{j.sub}</p>
                  <p>{j.d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Practices ---------- */}
      <section className="farm-practices container">
        <SectionTitle kicker="How we farm" title="Our Farming Standards" sub="The rules every partner farm signs up to." />
        <div className="practice-grid">
          {PRACTICES.map((p, n) => (
            <Reveal key={p.t} className="practice-card" delay={(n % 3) * 90}>
              <span className="practice-icon"><Ico d={ICONS[p.icon]} /></span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Seasons ---------- */}
      <section className="farm-seasons">
        <div className="container seasons-grid">
          <Reveal className="seasons-img" from="left" style={{ clipPath: clipB }}>
            <img src={pic(IMG.pasture, 1400)} alt="" loading="lazy" className={`season-${season}`} />
          </Reveal>
          <div>
            <p className="kicker">A year on the farm</p>
            <h2>Life through the seasons</h2>
            <div className="season-tabs" role="tablist" aria-label="Seasons">
              {SEASONS.map((x) => (
                <button
                  key={x.id}
                  role="tab"
                  id={`tab-${x.id}`}
                  aria-selected={season === x.id}
                  aria-controls="season-panel"
                  className={season === x.id ? 'active' : ''}
                  onClick={() => setSeason(x.id)}
                >
                  {x.name}
                </button>
              ))}
            </div>
            <div id="season-panel" role="tabpanel" aria-labelledby={`tab-${s.id}`} className="season-panel" key={s.id}>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <p className="season-tip">{s.tip}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Partner farms ---------- */}
      <section className="farm-partners container">
        <SectionTitle kicker="Our partners" title="The Families Behind Your Food" sub="Real farms, real people." />
        <div className="partner-grid">
          {FARMS.map((f, n) => (
            <Reveal key={f.name} delay={n * 100}>
              <article className="family-card" tabIndex={0}>
                <div className="family-photo">
                  <img src={f.img} alt={f.alt} loading="lazy" width={900} height={1200} />
                  <span className="family-since">Partner since {f.since}</span>
                </div>
                <div className="family-body">
                  <p className="kicker">{f.what}</p>
                  <h3>{f.name}</h3>
                  <p className="family-meta">
                    {f.family} · {f.where}
                  </p>
                  <blockquote>“{f.quote}”</blockquote>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Gallery ---------- */}
      <FarmGallery />

      {/* ---------- FAQ ---------- */}
      <section className="farm-faq container narrow">
        <SectionTitle kicker="Good questions" title="Farm FAQs" />
        {FAQ.map((f) => (
          <details key={f.q} className="faq">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      {/* ---------- CTA ---------- */}
      <section className="cta-band" style={{ backgroundImage: `linear-gradient(90deg, rgba(110,22,27,.92), rgba(110,22,27,.55)), url(${pic(IMG.heroFlatlay, 2000)})` }}>
        <div className="container">
          <Reveal>
            <h2>Taste the difference good farming makes.</h2>
            <p>Order farm-fresh cuts from your nearest store and pick them up today.</p>
            <div className="cta-actions">
              <Link to="/shop" className="btn btn-light">Shop farm-fresh cuts</Link>
              <Link to="/stores" className="btn btn-outline-light">Find a store</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
