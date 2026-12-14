import type { Product } from '../data/products'

export const money = (n: number) =>
  n.toLocaleString('en-CA', { style: 'currency', currency: 'CAD' })

export const kg = (n: number) => (n < 1 ? `${Math.round(n * 1000)} g` : `${+n.toFixed(2)} kg`)

/** Simulated inbound Business Central price lookup (GET price by SKU). */
export function fetchPrice(product: Product): Promise<number> {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      if (product.pricePerKg == null) {
        console.error(`[BC pricing] No valid price returned for SKU ${product.sku}`)
        reject(new Error('PRICE_UNAVAILABLE'))
      } else resolve(product.pricePerKg)
    }, 450)
  })
}

export const estimatedCleanWeight = (weightKg: number, lossPct: number) => weightKg * (1 - lossPct / 100)

/* ---------- Pickup windows (same-day only) ---------- */
export type PickupWindow = { id: string; start: number; end: number; label: string }
const fmtH = (h: number) => `${h > 12 ? h - 12 : h} ${h >= 12 ? 'PM' : 'AM'}`
export const PICKUP_WINDOWS: PickupWindow[] = [10, 12, 14, 16, 18, 20].map((s) => ({
  id: `w${s}`,
  start: s,
  end: s + 2,
  label: `${fmtH(s)} – ${fmtH(s + 2)}`,
}))

export type WindowState = 'open' | 'past' | 'current'
/** Past windows & the currently active window are disabled; future ones on the same day are selectable. */
export function windowState(win: PickupWindow, hour: number): WindowState {
  if (hour >= win.end) return 'past'
  if (hour >= win.start) return 'current'
  return 'open'
}

export const nowHour = () => {
  const d = new Date()
  return d.getHours() + d.getMinutes() / 60
}

/* ---------- Rough "torn brush" edge generator for images ---------- */
function rng(seed: number) {
  return () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
}
export function roughClip(seed = 7, amp = 3.2, steps = 26) {
  const r = rng(seed)
  const pts: string[] = []
  for (let i = 0; i <= steps; i++) pts.push(`${(i / steps) * 100}% ${r() * amp}%`)
  for (let i = 1; i <= steps; i++) pts.push(`${100 - r() * amp}% ${(i / steps) * 100}%`)
  for (let i = steps - 1; i >= 0; i--) pts.push(`${(i / steps) * 100}% ${100 - r() * amp}%`)
  for (let i = steps - 1; i >= 1; i--) pts.push(`${r() * amp}% ${(i / steps) * 100}%`)
  return `polygon(${pts.join(',')})`
}

export const uid = () => Math.random().toString(36).slice(2, 8).toUpperCase()
