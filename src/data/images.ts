// Local brand photography (optimised WebP copies of src/assets/images/*.png).
import heroFlatlay from '../assets/images/web/hero-flatlay.webp'
import farmPasture from '../assets/images/web/farm-pasture.webp'
import farmCattle from '../assets/images/web/farm-cattle.webp'
import topSirloin from '../assets/images/web/top-sirloin.webp'
import nyStrip from '../assets/images/web/ny-strip.webp'
import chuckCubes from '../assets/images/web/chuck-cubes.webp'
import filetMignon from '../assets/images/web/filet-mignon.webp'
import butcherCutting from '../assets/images/web/butcher-cutting.webp'
import packingBox from '../assets/images/web/packing-box.webp'
import vacuumPacks from '../assets/images/web/vacuum-packs.webp'
import animalCow from '../assets/images/web/animal-cow.webp'
import animalSheep from '../assets/images/web/animal-sheep.webp'
import animalGoat from '../assets/images/web/animal-goat.webp'
import animalHen from '../assets/images/web/animal-hen.webp'

import familyBeef from '../assets/images/web/family-beef.webp'
import familyGoat from '../assets/images/web/family-goat.webp'
import familyPoultry from '../assets/images/web/family-poultry.webp'
import familyLamb from '../assets/images/web/family-lamb.webp'

/** Partner farm family portraits (from src/assets/family-img, watermark cropped, 3:4). */
export const FAMILIES = { beef: familyBeef, goat: familyGoat, poultry: familyPoultry, lamb: familyLamb } as const

import farmStep1 from '../assets/images/web/farm-step-1.webp'
import farmStep2 from '../assets/images/web/farm-step-2.webp'
import farmStep3 from '../assets/images/web/farm-step-3.webp'
import farmStep4 from '../assets/images/web/farm-step-4.webp'

/** Farm journey photos 1–4 (from src/assets/farm-img, watermark cropped, 3:2). */
export const FARM_STEPS = [farmStep1, farmStep2, farmStep3, farmStep4] as const

/** Painted animal illustrations (from src/assets/images/sec-img, watermark cropped). */
export const ANIMALS = { cow: animalCow, sheep: animalSheep, goat: animalGoat, hen: animalHen } as const

export const LOCAL = {
  heroFlatlay,
  farmPasture,
  farmCattle,
  topSirloin,
  nyStrip,
  chuckCubes,
  filetMignon,
  butcherCutting,
  packingBox,
  vacuumPacks,
} as const

// Supporting photography from Pexels (https://www.pexels.com) — free to use under the Pexels licence.
export const px = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

/** An image source: a Pexels photo id (number) or a local asset URL (string). */
export type ImgSrc = number | string
export const pic = (src: ImgSrc, w = 1200) => (typeof src === 'number' ? px(src, w) : src)

export const IMG = {
  ribeye: 65175,
  striploin: LOCAL.topSirloin,
  nyStrip: LOCAL.nyStrip,
  filet: LOCAL.filetMignon,
  chuckCubes: LOCAL.chuckCubes,
  sirloinSliced: 769289,
  roast: 3535383,
  rawCuts: 5774154,
  chickenBreast: 5769383,
  wholeChicken: 616354,
  chickenKarahi: 7353380,
  chickenLegs: 2338407,
  lambRack: 410648,
  ribs: 8250723,
  kebab: 2233729,
  grillSteak: 2491273,
  fireGrill: 3997609,
  salmon: 1683545,
  cowsClose: LOCAL.farmCattle,
  pasture: LOCAL.farmPasture,
  heroFlatlay: LOCAL.heroFlatlay,
  butcher: LOCAL.butcherCutting,
  packing: LOCAL.packingBox,
  vacuumPacks: LOCAL.vacuumPacks,
  steakPlate: 1251208,
} as const
