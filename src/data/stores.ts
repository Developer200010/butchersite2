import { FARM_STEPS, IMG, type ImgSrc } from './images'

export type StoreSlide = { img: ImgSrc; title: string; text: string; alt: string }

export type Store = {
  id: string
  code: string
  name: string
  tagline: string
  about: string
  address: string
  city: string
  /** Approximate coordinates, used for distance sorting and the map. */
  lat: number
  lng: number
  phone: string
  hours: { open: number; close: number } // 24h clock
  acceptingOrders: boolean
  pausedReason?: string
  /** Optional store-specific logo. Falls back to the Iqbal Foods badge when not given. */
  logo?: ImgSrc
  /** 2–3 carousel slides for the store landing page. */
  slides: StoreSlide[]
  /** Products this store lists (master catalogue ids). */
  productIds: string[]
}

// Demo store data — replace with GET /stores and GET /stores/:storeId/products once the API is available.
export const STORES: Store[] = [
  {
    id: 'thorncliffe',
    code: 'TPK',
    name: 'Thorncliffe Park',
    tagline: 'Our flagship butcher counter',
    about:
      'Our largest counter, with the full Iqbal Foods range — dry-aged steaks, fresh zabiha poultry, lamb, goat and house-marinated BBQ cuts, prepared by our most experienced butchers.',
    address: '45 Overlea Blvd, Toronto, ON',
    city: 'Toronto',
    lat: 43.7057,
    lng: -79.3466,
    phone: '(416) 555-0142',
    hours: { open: 9, close: 22 },
    acceptingOrders: true,
    slides: [
      { img: IMG.heroFlatlay, title: 'Fresh from our flagship counter', text: 'The full Iqbal Foods range, cut to order every day.', alt: 'Cubed beef on a white plate with fresh mince, garlic and herbs' },
      { img: IMG.butcher, title: 'Master butchers at work', text: 'Every order is hand-cut to your chosen weight and size.', alt: 'Butcher slicing steaks on a wooden block' },
      { img: IMG.pasture, title: 'Straight from Ontario pastures', text: 'Grass-fed beef and lamb from our partner family farms.', alt: 'Cattle grazing on a green pasture' },
    ],
    productIds: [
      'ribeye', 'striploin', 'ny-strip', 'filet-mignon', 'sirloin-slices', 'beef-roast', 'beef-stew',
      'lamb-rack', 'lamb-ribs', 'goat-curry',
      'chicken-breast', 'whole-chicken', 'chicken-karahi', 'chicken-legs',
      'salmon', 'seekh-kebab', 'bbq-steak',
    ],
  },
  {
    id: 'mississauga',
    code: 'MSS',
    name: 'Mississauga Heartland',
    tagline: 'Steaks, poultry & grill favourites',
    about:
      'A busy neighbourhood counter known for premium steaks and fresh poultry, plus a weekend grill station with our seekh kebab mix and peri-peri marinades.',
    address: '5980 Mavis Rd, Mississauga, ON',
    city: 'Mississauga',
    lat: 43.6176,
    lng: -79.6931,
    phone: '(905) 555-0178',
    hours: { open: 9, close: 22 },
    acceptingOrders: true,
    slides: [
      { img: IMG.filet, title: 'Premium steaks, cut to order', text: 'Filet mignon, striploin and ribeye from grass-fed cattle.', alt: 'Two raw filet mignon steaks on slate' },
      { img: IMG.vacuumPacks, title: 'Sealed fresh for pickup', text: 'Vacuum-packed and labelled, ready when you arrive.', alt: 'Vacuum-sealed steaks on butcher paper' },
      { img: FARM_STEPS[0], title: 'Raised on open pasture', text: 'Every cut traces back to a family farm we know.', alt: 'Cattle grazing on rolling pasture' },
    ],
    productIds: [
      'ribeye', 'striploin', 'ny-strip', 'filet-mignon', 'sirloin-slices', 'beef-stew',
      'chicken-breast', 'whole-chicken', 'chicken-karahi', 'chicken-legs',
      'seekh-kebab', 'bbq-steak', 'lamb-ribs',
    ],
  },
  {
    id: 'brampton',
    code: 'BRM',
    name: 'Brampton Queen St',
    tagline: 'Family packs & everyday cuts',
    about:
      'Built for busy families — generous family packs of curry cuts, chicken and lamb, portioned exactly the way you cook them through the week.',
    address: '220 Queen St E, Brampton, ON',
    city: 'Brampton',
    lat: 43.6955,
    lng: -79.7505,
    phone: '(905) 555-0119',
    hours: { open: 10, close: 22 },
    acceptingOrders: true,
    slides: [
      { img: IMG.chuckCubes, title: 'Curry cuts, the way you like them', text: 'Small, medium or large — cleaned and portioned for you.', alt: 'Cubed raw beef on slate with rosemary' },
      { img: IMG.packing, title: 'Family packs, packed with care', text: 'Split your order into the packs you need for the week.', alt: 'An order being packed into an insulated box' },
    ],
    productIds: [
      'beef-stew', 'striploin', 'sirloin-slices', 'beef-roast',
      'lamb-rack', 'lamb-ribs', 'goat-curry',
      'chicken-breast', 'whole-chicken', 'chicken-karahi', 'chicken-legs',
      'bbq-steak',
    ],
  },
  {
    id: 'scarborough',
    code: 'SCB',
    name: 'Scarborough Town',
    tagline: 'Lamb, goat & traditional cuts',
    about:
      'Our specialist counter for lamb and goat, with traditional cuts for karahi, nihari and biryani, alongside fresh zabiha chicken every morning.',
    address: '1120 Ellesmere Rd, Scarborough, ON',
    city: 'Scarborough',
    lat: 43.768,
    lng: -79.281,
    phone: '(416) 555-0163',
    hours: { open: 9, close: 21 },
    acceptingOrders: false,
    pausedReason: 'This store is very busy right now and has paused new orders. Please try again shortly or choose another store.',
    slides: [
      { img: FARM_STEPS[2], title: 'Lamb & goat specialists', text: 'Pasture-raised flocks, cut for your favourite family recipes.', alt: 'Cattle and sheep eating hay on a farm' },
      { img: IMG.striploin, title: 'Traditional cuts, done right', text: 'Karahi, nihari and biryani cuts prepared by hand.', alt: 'Raw top sirloin steak on slate with garlic and rosemary' },
      { img: FARM_STEPS[1], title: 'Cared for every day', text: 'Our farmers know every animal in the herd.', alt: 'A farmer checking on a cow and her calf' },
    ],
    productIds: [
      'lamb-rack', 'lamb-ribs', 'goat-curry', 'beef-stew', 'sirloin-slices',
      'chicken-breast', 'whole-chicken', 'chicken-karahi', 'chicken-legs',
      'seekh-kebab',
    ],
  },
]

export const findStore = (id: string | null | undefined) => STORES.find((s) => s.id === id) ?? null

/** Whether a store lists a product at all (separate from temporary availability). */
export const storeLists = (storeId: string | null | undefined, productId: string) => {
  const s = findStore(storeId)
  return !s || s.productIds.includes(productId)
}
