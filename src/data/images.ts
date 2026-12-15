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
import farmC from '../assets/farm-c.jpg'
import deliver1 from '../assets/deliver/1.jpg'
import deliver2 from '../assets/deliver/2.jpg'
import deliver3 from '../assets/deliver/3.jpg'
import animalCow from '../assets/images/sec-img/Gemini_Generated_Image_ihdn3aihdn3aihdn.png'
import animalSheep from '../assets/images/sec-img/Gemini_Generated_Image_ihdn3aihdn3aihdn (1).png'
import animalGoat from '../assets/images/sec-img/Gemini_Generated_Image_ihdn3aihdn3aihdn (2).png'
import animalHen from '../assets/images/sec-img/Gemini_Generated_Image_ihdn3aihdn3aihdn (3).png'
import footerImg from '../assets/fotter-img.png'

import family2Beef from '../assets/family2/pexels-alena-33948517.jpg'
import family2Goat from '../assets/family2/pexels-novirina-ru-24896224.jpg'
import family2Poultry from '../assets/family2/pexels-gabrielpompeo-4676941.jpg'
import family2Lamb from '../assets/family2/pexels-anastasia-shuraeva-7673835.jpg'

// Farm gallery set requested for the farm page.
import farmGallery1 from '../assets/farm-img2/pexels-wijs-wise-136435282-13299586.jpg'
import farmGallery2 from '../assets/farm-img2/pexels-nc-farm-bureau-mark-33777992.jpg'
import farmGallery3 from '../assets/farm-img2/pexels-judas-isariot-77753554-14114331.jpg'
import farmGallery4 from '../assets/farm-img2/pexels-harrisonkbalmer-35860839.jpg'
import farmGallery5 from '../assets/farm-img2/pexels-conseil-en-agriculture-531373182-16462984.jpg'
import farmGallery6 from '../assets/farm-img2/pexels-brett-sayles-5463563.jpg'
import farmGallery7 from '../assets/farm-img2/pexels-beratinarsivi-12840453.jpg'
import farmGallery8 from '../assets/farm-img2/pexels-ashlyn-decorges-2162898686-39334207.jpg'
import farmGallery9 from '../assets/farm-img2/pexels-anastasia-shuraeva-7673845.jpg'

/** Partner farm family portraits from the family2 asset set. */
export const FAMILIES = { beef: family2Beef, goat: family2Goat, poultry: family2Poultry, lamb: family2Lamb } as const

export const FARM_GALLERY = [
  farmGallery1,
  farmGallery2,
  farmGallery3,
  farmGallery4,
  farmGallery5,
  farmGallery6,
  farmGallery7,
  farmGallery8,
  farmGallery9,
] as const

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
  farmC,
  deliver1,
  deliver2,
  deliver3,
  footerImg,
} as const

// Supporting photography from Pexels (https://www.pexels.com) — free to use under the Pexels licence.
export const px = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

/** An image source: a Pexels photo id (number) or a local asset URL (string). */
export type ImgSrc = number | string
export const pic = (src: ImgSrc, w = 1200) => (typeof src === 'number' ? px(src, w) : src)

export const IMG = {
  /** Pexels 29834275 — modern butcher shop counter with refrigerated display cases. */
  storeInterior: 29834275,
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
  farmC: LOCAL.farmC,
  heroFlatlay: LOCAL.heroFlatlay,
  butcher: LOCAL.butcherCutting,
  packing: LOCAL.packingBox,
  vacuumPacks: LOCAL.vacuumPacks,
  deliver1: LOCAL.deliver1,
  deliver2: LOCAL.deliver2,
  deliver3: LOCAL.deliver3,
  footerImg: LOCAL.footerImg,
  steakPlate: 1251208,
} as const
