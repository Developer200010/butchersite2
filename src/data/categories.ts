import { CATEGORIES, PRODUCTS, type Product } from './products'
import type { ImgSrc } from './images'

/** A browsable "What's cooking today?" tile. Each one is a filter over the master catalogue. */
export type CategoryTile = {
  slug: string
  name: string
  blurb: string
  match: (p: Product) => boolean
  /** Product whose photo is used on the plate (falls back to the first match). */
  imageFrom?: string
  rim?: 'dark' | 'clay'
  tag?: 'NEW' | 'SALE' | 'HOT'
  /** Hidden tiles resolve as pages (e.g. from the navbar) but are not shown in the home grid. */
  hidden?: boolean
}

const has = (p: Product, ...words: string[]) => {
  const text = `${p.name} ${p.subtitle}`.toLowerCase()
  return words.some((w) => text.includes(w))
}
const blurb = (id: string) => CATEGORIES.find((c) => c.id === id)?.blurb ?? ''

const ALL_TILES: CategoryTile[] = [
  { slug: 'beef', name: 'Beef Steak', blurb: blurb('beef'), match: (p) => p.category === 'beef', imageFrom: 'ribeye', rim: 'dark' },
  { slug: 'lamb', name: 'Lamb', blurb: 'Pasture-raised lamb, cut for curries, grills and roasts.', match: (p) => p.category === 'lamb-goat' && has(p, 'lamb'), rim: 'dark' },
  { slug: 'goat', name: 'Goat', blurb: 'Tender baby goat, cleaned and cut for traditional recipes.', match: (p) => p.category === 'lamb-goat' && has(p, 'goat'), rim: 'clay' },
  { slug: 'poultry', name: 'Chicken & Poultry', blurb: blurb('poultry'), match: (p) => p.category === 'poultry', rim: 'dark' },
  { slug: 'seafood', name: 'Fish & Seafood', blurb: blurb('seafood'), match: (p) => p.category === 'seafood', rim: 'dark' },
  { slug: 'marinated', name: 'BBQ & Marinated', blurb: blurb('marinated'), match: (p) => p.category === 'marinated', rim: 'clay', tag: 'HOT' },
  { slug: 'steaks', name: 'Premium Steaks', blurb: 'Ribeye, striploin and filet — grass-fed and hand-cut.', match: (p) => p.category === 'beef' && has(p, 'steak', 'filet', 'strip', 'ribeye'), imageFrom: 'filet-mignon', rim: 'dark' },
  { slug: 'curry-cuts', name: 'Curry Cuts', blurb: 'Bone-in and boneless cuts portioned for curries and karahi.', match: (p) => has(p, 'curry', 'karahi', 'chuck', 'stew'), rim: 'clay' },
  { slug: 'kebab', name: 'Kebab & Grill', blurb: 'Seekh mixes and grill-ready cuts for the barbecue.', match: (p) => has(p, 'kebab', 'seekh', 'ribs', 'peri'), rim: 'clay' },
  { slug: 'roasts', name: 'Roasts & Whole', blurb: 'Whole birds and roasting joints for the family table.', match: (p) => has(p, 'roast', 'whole', 'rack'), rim: 'dark' },
  { slug: 'bestsellers', name: 'Bestsellers', blurb: 'The cuts our customers come back for every week.', match: (p) => p.badge === 'Popular', rim: 'dark' },
  { slug: 'deals', name: 'Deals of the Day', blurb: 'Butcher-counter favourites at a special price.', match: (p) => p.badge === 'Sale' || p.compareAtPerKg != null, rim: 'clay', tag: 'SALE' },
  { slug: 'new', name: 'New Arrivals', blurb: 'Fresh additions to the Iqbal Foods counter.', match: (p) => p.badge === 'New', rim: 'dark', tag: 'NEW' },
  { slug: 'lamb-goat', name: 'Lamb & Goat', blurb: blurb('lamb-goat'), match: (p) => p.category === 'lamb-goat', hidden: true },
  { slug: 'all', name: 'All Products', blurb: 'The complete Iqbal Foods butcher counter.', match: () => true, rim: 'clay' },
]

export const productsFor = (tile: CategoryTile) => PRODUCTS.filter(tile.match)

/** Tiles with at least one product, in display order. */
export const CATEGORY_TILES = ALL_TILES.filter((t) => productsFor(t).length > 0)
export const HOME_TILES = CATEGORY_TILES.filter((t) => !t.hidden)

export const findTile = (slug: string | undefined) => CATEGORY_TILES.find((t) => t.slug === slug) ?? null

export const tileImage = (tile: CategoryTile): ImgSrc => {
  const list = productsFor(tile)
  return (list.find((p) => p.id === tile.imageFrom) ?? list[0]).image
}
