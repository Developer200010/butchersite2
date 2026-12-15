import { IMG, type ImgSrc } from './images'
import { storeLists } from './stores'

export type CategoryId = 'beef' | 'lamb-goat' | 'poultry' | 'seafood' | 'marinated'

export type Category = { id: CategoryId; name: string; blurb: string }

export const CATEGORIES: Category[] = [
  { id: 'beef', name: 'Beef Steak', blurb: '100% halal, grass-fed and hand-cut daily.' },
  { id: 'lamb-goat', name: 'Lamb & Goat', blurb: 'Tender cuts from trusted local farms.' },
  { id: 'poultry', name: 'Poultry', blurb: 'Fresh, never frozen. Hormone-free.' },
  { id: 'seafood', name: 'Seafood', blurb: 'Cleaned and cut the way you like.' },
  { id: 'marinated', name: 'BBQ & Marinated', blurb: 'House spice blends, ready for the grill.' },
]

export type Option = { id: string; label: string }
export type WeightOption = Option & { kg: number }
export type CleaningOption = Option & { lossPct: number }
export type PortionOption = Option & { packs: number }

export type Product = {
  id: string
  sku: string
  name: string
  subtitle: string
  category: CategoryId
  image: ImgSrc
  description: string
  /** Simulated Business Central price per kg. null = no valid price returned. */
  pricePerKg: number | null
  compareAtPerKg?: number
  badge?: 'Sale' | 'New' | 'Popular'
  weights: WeightOption[]
  cuts: Option[]
  cleaning: CleaningOption[]
  portions: PortionOption[]
}

const w = (...kgs: number[]): WeightOption[] =>
  kgs.map((kg) => ({ id: `${kg}kg`, kg, label: kg < 1 ? `${kg * 1000} g` : `${kg} kg` }))

const portions: PortionOption[] = [
  { id: 'p1', label: 'Single pack', packs: 1 },
  { id: 'p2', label: 'Split in 2 packs', packs: 2 },
  { id: 'p4', label: 'Split in 4 packs', packs: 4 },
]

const steakCuts: Option[] = [
  { id: 'whole', label: 'Whole piece' },
  { id: 'steak1', label: '1" steaks' },
  { id: 'steak15', label: '1.5" steaks' },
  { id: 'thin', label: 'Thin slices' },
]
const beefCleaning: CleaningOption[] = [
  { id: 'fat-on', label: 'Fat on (light trim)', lossPct: 5 },
  { id: 'fat-trim', label: 'Fully fat trimmed', lossPct: 12 },
]
const chickenCuts: Option[] = [
  { id: 'whole', label: 'Whole' },
  { id: 'eight', label: '8 pieces' },
  { id: 'curry', label: 'Curry cut (12–14 pcs)' },
  { id: 'cubes', label: 'Boneless cubes' },
]
const chickenCleaning: CleaningOption[] = [
  { id: 'skin-on', label: 'Skin on', lossPct: 4 },
  { id: 'skinless', label: 'Skinless', lossPct: 18 },
]
const lambCuts: Option[] = [
  { id: 'small', label: 'Small curry (1")' },
  { id: 'medium', label: 'Medium (2")' },
  { id: 'large', label: 'Large chunks' },
  { id: 'whole', label: 'Whole' },
]
const lambCleaning: CleaningOption[] = [
  { id: 'regular', label: 'Regular clean', lossPct: 8 },
  { id: 'extra', label: 'Extra fat removed', lossPct: 15 },
]

export const PRODUCTS: Product[] = [
  {
    id: 'ribeye',
    sku: 'BF-RIB-001',
    name: 'Grass-Fed Ribeye Steak',
    subtitle: 'Bone-in, AAA',
    category: 'beef',
    image: IMG.ribeye,
    description: 'Richly marbled ribeye from grass-fed Ontario cattle, dry-aged 21 days for deep flavour and a buttery bite.',
    pricePerKg: 54.99,
    badge: 'Popular',
    weights: w(0.5, 1, 1.5, 2),
    cuts: steakCuts,
    cleaning: beefCleaning,
    portions,
  },
  {
    id: 'striploin',
    sku: 'BF-STP-002',
    name: 'Grass-Fed Top Sirloin',
    subtitle: 'Approx. 8 oz steaks',
    category: 'beef',
    image: IMG.striploin,
    description: 'Lean, beefy and versatile. Our top sirloin is cut to order and trimmed by our in-store butchers.',
    pricePerKg: 38.99,
    compareAtPerKg: 44.99,
    badge: 'Sale',
    weights: w(0.5, 1, 1.5, 2),
    cuts: steakCuts,
    cleaning: beefCleaning,
    portions,
  },
  {
    id: 'ny-strip',
    sku: 'BF-NYS-003',
    name: 'Grass-Fed New York Strip',
    subtitle: 'Centre cut',
    category: 'beef',
    image: IMG.nyStrip,
    description: 'A steakhouse classic with a firm texture and a rich fat cap. Perfect on a hot cast-iron pan.',
    pricePerKg: 49.99,
    weights: w(0.5, 1, 1.5, 2),
    cuts: steakCuts,
    cleaning: beefCleaning,
    portions,
  },
  {
    id: 'sirloin-slices',
    sku: 'BF-SLC-004',
    name: 'Beef Sirloin, Thin Sliced',
    subtitle: 'For stir-fry & nihari',
    category: 'beef',
    image: IMG.sirloinSliced,
    description: 'Tender sirloin sliced against the grain — ready for stir-fries, wraps and quick weeknight dinners.',
    pricePerKg: 32.49,
    weights: w(0.5, 1, 2),
    cuts: [
      { id: 'thin', label: 'Thin slices' },
      { id: 'strips', label: 'Strips' },
      { id: 'cubes', label: 'Cubes' },
    ],
    cleaning: beefCleaning,
    portions,
  },
  {
    id: 'beef-roast',
    sku: 'BF-RST-005',
    name: 'Eye of Round Roast',
    subtitle: 'Sunday roast favourite',
    category: 'beef',
    image: IMG.roast,
    description: 'A lean, even roast that slices beautifully. Tie it, season it and let the oven do the work.',
    pricePerKg: 27.99,
    badge: 'New',
    weights: w(1, 1.5, 2, 3),
    cuts: [
      { id: 'whole', label: 'Whole, tied' },
      { id: 'halved', label: 'Halved' },
      { id: 'stew', label: 'Stew cubes' },
    ],
    cleaning: beefCleaning,
    portions,
  },
  {
    id: 'beef-stew',
    sku: 'BF-STW-006',
    name: 'Grass-Fed Boneless Chuck',
    subtitle: '~1.5 lb, curry cubes',
    category: 'beef',
    image: IMG.chuckCubes,
    description: 'Slow-cook hero. Well-marbled boneless chuck, cubed for rich curries, nihari and stews.',
    pricePerKg: 19.99,
    weights: w(1, 2, 3, 5),
    cuts: lambCuts,
    cleaning: lambCleaning,
    portions,
  },
  {
    id: 'filet-mignon',
    sku: 'BF-FLT-007',
    name: 'Grass-Fed Filet Mignon',
    subtitle: '6 oz, centre cut',
    category: 'beef',
    image: IMG.filet,
    description: 'The most tender cut on the animal. Hand-trimmed centre-cut tenderloin medallions with a clean, buttery bite.',
    pricePerKg: 79.99,
    compareAtPerKg: 89.99,
    badge: 'Sale',
    weights: w(0.5, 1, 1.5),
    cuts: [
      { id: 'medallion', label: '6 oz medallions' },
      { id: 'double', label: '10 oz double-cut' },
      { id: 'whole', label: 'Whole tenderloin piece' },
    ],
    cleaning: beefCleaning,
    portions,
  },
  {
    id: 'lamb-rack',
    sku: 'LM-RCK-001',
    name: 'Frenched Lamb Rack',
    subtitle: '8 ribs, New Zealand',
    category: 'lamb-goat',
    image: IMG.lambRack,
    description: 'Elegant, tender and easy to cook. Frenched by hand so it is ready for the oven or the grill.',
    pricePerKg: 59.99,
    weights: w(0.5, 1, 1.5),
    cuts: [
      { id: 'whole', label: 'Whole rack' },
      { id: 'double', label: 'Double chops' },
      { id: 'single', label: 'Single chops' },
    ],
    cleaning: lambCleaning,
    portions,
  },
  {
    id: 'lamb-ribs',
    sku: 'LM-RIB-002',
    name: 'Lamb Ribs',
    subtitle: 'Riblets, slow-cook ready',
    category: 'lamb-goat',
    image: IMG.ribs,
    description: 'Meaty lamb riblets that turn sticky and tender after a low and slow braise or smoke.',
    pricePerKg: 24.99,
    weights: w(1, 1.5, 2),
    cuts: lambCuts,
    cleaning: lambCleaning,
    portions,
  },
  {
    id: 'goat-curry',
    sku: 'GT-CUR-003',
    name: 'Baby Goat Curry Cut',
    subtitle: 'Bone-in, mixed cuts',
    category: 'lamb-goat',
    image: IMG.fireGrill,
    // Demo of Business Central "no valid price" behaviour.
    pricePerKg: null,
    description: 'Tender young goat, bone-in, cut to your preferred size for karahi, biryani or curry.',
    weights: w(1, 2, 3),
    cuts: lambCuts,
    cleaning: lambCleaning,
    portions,
  },
  {
    id: 'chicken-breast',
    sku: 'CK-BRS-001',
    name: 'Boneless Chicken Breast',
    subtitle: 'Air-chilled, hormone-free',
    category: 'poultry',
    image: IMG.chickenBreast,
    description: 'Plump, air-chilled chicken breast. Clean flavour, no added water and no hormones.',
    pricePerKg: 17.99,
    badge: 'Popular',
    weights: w(0.5, 1, 2, 3),
    cuts: [
      { id: 'whole', label: 'Whole fillets' },
      { id: 'butterfly', label: 'Butterflied' },
      { id: 'cubes', label: 'Cubes' },
      { id: 'strips', label: 'Strips' },
    ],
    cleaning: [
      { id: 'trimmed', label: 'Trimmed', lossPct: 3 },
      { id: 'tender-off', label: 'Tenderloin removed', lossPct: 10 },
    ],
    portions,
  },
  {
    id: 'whole-chicken',
    sku: 'CK-WHL-002',
    name: 'Whole Fresh Chicken',
    subtitle: 'Zabiha halal, 1.2–1.6 kg',
    category: 'poultry',
    image: IMG.wholeChicken,
    description: 'Hand-slaughtered zabiha chicken, delivered fresh to our stores every morning.',
    pricePerKg: 9.49,
    weights: w(1, 1.5, 3),
    cuts: chickenCuts,
    cleaning: chickenCleaning,
    portions,
  },
  {
    id: 'chicken-karahi',
    sku: 'CK-KRH-003',
    name: 'Chicken Karahi Cut',
    subtitle: 'Small bone-in pieces',
    category: 'poultry',
    image: IMG.chickenKarahi,
    description: 'Cut small for quick, high-heat karahi cooking — the way our grandmothers asked for it.',
    pricePerKg: 11.99,
    weights: w(1, 1.5, 2, 3),
    cuts: chickenCuts,
    cleaning: chickenCleaning,
    portions,
  },
  {
    id: 'chicken-legs',
    sku: 'CK-LEG-004',
    name: 'Chicken Leg Quarters',
    subtitle: 'Thigh & drumstick',
    category: 'poultry',
    image: IMG.chickenLegs,
    description: 'Juicy, forgiving and full of flavour. Great roasted, grilled or in a slow-cooked curry.',
    pricePerKg: 8.99,
    compareAtPerKg: 10.49,
    badge: 'Sale',
    weights: w(1, 2, 3),
    cuts: chickenCuts,
    cleaning: chickenCleaning,
    portions,
  },
  {
    id: 'salmon',
    sku: 'SF-SAL-001',
    name: 'Atlantic Salmon Fillet',
    subtitle: 'Sashimi grade',
    category: 'seafood',
    image: IMG.salmon,
    description: 'Bright, buttery salmon fillets, skinned and pin-boned to order by our fishmonger.',
    pricePerKg: 36.99,
    weights: w(0.5, 1, 1.5),
    cuts: [
      { id: 'fillet', label: 'Whole fillet' },
      { id: 'portions', label: '6 oz portions' },
      { id: 'cubes', label: 'Cubes' },
    ],
    cleaning: [
      { id: 'skin-on', label: 'Skin on', lossPct: 2 },
      { id: 'skinless', label: 'Skinless', lossPct: 10 },
      { id: 'boned', label: 'Skinless & pin-boned', lossPct: 12 },
    ],
    portions,
  },
  {
    id: 'seekh-kebab',
    sku: 'MR-KBB-001',
    name: 'Beef Seekh Kebab Mix',
    subtitle: 'House spice blend',
    category: 'marinated',
    image: IMG.kebab,
    description: 'Freshly ground beef mixed with onion, coriander and our house spice blend. Skewer and grill.',
    pricePerKg: 21.99,
    badge: 'New',
    weights: w(0.5, 1, 2),
    cuts: [
      { id: 'mince', label: 'Loose mix' },
      { id: 'skewered', label: 'Pre-skewered' },
    ],
    cleaning: [{ id: 'ready', label: 'Ready to cook', lossPct: 0 }],
    portions,
  },
  {
    id: 'bbq-steak',
    sku: 'MR-BBQ-002',
    name: 'Peri-Peri Marinated Steak',
    subtitle: 'Grill-ready',
    category: 'marinated',
    image: IMG.grillSteak,
    description: 'Striploin steaks marinated overnight in our smoky peri-peri. Straight from fridge to flame.',
    pricePerKg: 42.99,
    weights: w(0.5, 1, 1.5),
    cuts: [
      { id: 'steak1', label: '1" steaks' },
      { id: 'strips', label: 'Fajita strips' },
    ],
    cleaning: [{ id: 'ready', label: 'Ready to cook', lossPct: 0 }],
    portions,
  },
]

export const findProduct = (id: string | undefined) => PRODUCTS.find((p) => p.id === id) ?? null

export type Availability = 'available' | 'unavailable' | 'paused'

/** Store-specific availability overrides. Anything not listed is available. */
const AVAILABILITY: Record<string, Partial<Record<string, Availability>>> = {
  thorncliffe: { 'lamb-ribs': 'paused' },
  mississauga: { salmon: 'unavailable', 'lamb-rack': 'unavailable' },
  brampton: { 'bbq-steak': 'paused', 'beef-roast': 'unavailable' },
  scarborough: {},
}

export const availabilityFor = (storeId: string | null, productId: string): Availability =>
  !storeLists(storeId, productId) ? 'unavailable' : (storeId && AVAILABILITY[storeId]?.[productId]) || 'available'

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  available: 'Available',
  unavailable: 'Not sold at this store',
  paused: 'Temporarily paused',
}
