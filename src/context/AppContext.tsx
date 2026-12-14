/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { findStore } from '../data/stores'
import type { ImgSrc } from '../data/images'
import { PICKUP_WINDOWS, uid } from '../lib/utils'

export type User = { id: string; name: string; phone: string; email: string; guest?: boolean }

export type CartItem = {
  key: string
  productId: string
  sku: string
  name: string
  image: ImgSrc
  storeId: string
  weightKg: number
  weightLabel: string
  cut: string
  cleaning: string
  cleaningLossPct: number
  portion: string
  estCleanKg: number
  pricePerKg: number
  unitPrice: number
  qty: number
  ack: { weightVariationPct: number; cleaningLossPct: number; acceptedAt: string }
}

export type OrderStatus =
  | 'New'
  | 'Assigned'
  | 'In Process'
  | 'Ready for Pickup'
  | 'Delayed Pickup'
  | 'Missed Pickup'
  | 'Cancelled'
  | 'Complete'

export type Order = {
  id: string
  ref: string
  customerId: string
  storeId: string
  items: CartItem[]
  total: number
  pickup: { id: string; label: string; date: string }
  status: OrderStatus
  history: { status: OrderStatus | 'Cancellation requested' | 'Cancellation declined'; at: string; note?: string }[]
  cancellation?: { reason: string; requestedAt: string; outcome: 'pending' | 'approved' | 'declined' }
  sms: { at: string; text: string }[]
  createdAt: string
  updatedAt: string
}

export type Toast = { id: string; text: string; kind: 'info' | 'sms' | 'error' | 'success' }

type State = {
  user: User | null
  storeId: string | null
  cart: CartItem[]
  orders: Order[]
  demoHour: number | null
}

const KEY = 'iqbal-foods-demo-v1'
const initial: State = { user: null, storeId: null, cart: [], orders: [], demoHour: null }

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...initial, ...JSON.parse(raw) } : initial
  } catch {
    return initial
  }
}

type Ctx = State & {
  toasts: Toast[]
  storePickerOpen: boolean
  openStorePicker: (open: boolean) => void
  toast: (text: string, kind?: Toast['kind']) => void
  login: (u: User) => void
  logout: () => void
  setStore: (id: string) => void
  addToCart: (item: Omit<CartItem, 'key'>) => void
  setQty: (key: string, qty: number) => void
  removeItem: (key: string) => void
  clearCart: () => void
  placeOrder: (windowId: string) => Order
  cancelOrder: (id: string, reason: string) => void
  advanceOrder: (id: string) => void
  setDemoHour: (h: number | null) => void
}

const AppCtx = createContext<Ctx | null>(null)

const NEXT: Partial<Record<OrderStatus, OrderStatus>> = {
  New: 'Assigned',
  Assigned: 'In Process',
  'In Process': 'Ready for Pickup',
  'Ready for Pickup': 'Complete',
  'Delayed Pickup': 'Complete',
}

const SMS_FOR: Partial<Record<OrderStatus, (ref: string, store: string) => string>> = {
  'In Process': (r) => `Iqbal Foods: Our butchers have started preparing order ${r}.`,
  'Ready for Pickup': (r, s) => `Iqbal Foods: Order ${r} is ready for pickup at ${s}. See you soon!`,
  Complete: (r) => `Iqbal Foods: Order ${r} has been collected. Thank you for shopping with us!`,
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load)
  const [toasts, setToasts] = useState<Toast[]>([])
  const [storePickerOpen, openStorePicker] = useState(false)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state))
  }, [state])

  const toast = useCallback((text: string, kind: Toast['kind'] = 'info') => {
    const id = uid()
    setToasts((t) => [...t, { id, text, kind }])
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), kind === 'sms' ? 6500 : 4000)
  }, [])

  const patchOrder = useCallback((id: string, fn: (o: Order) => Order) => {
    setState((s) => ({ ...s, orders: s.orders.map((o) => (o.id === id ? fn(o) : o)) }))
  }, [])

  const value = useMemo<Ctx>(() => {
    const now = () => new Date().toISOString()
    const sms = (o: Order, text: string): Order => {
      toast(`SMS to ${state.user?.phone ?? 'customer'}: ${text}`, 'sms')
      return { ...o, sms: [...o.sms, { at: now(), text }] }
    }
    return {
      ...state,
      toasts,
      storePickerOpen,
      openStorePicker,
      toast,
      login: (u) => setState((s) => ({ ...s, user: u })),
      logout: () => setState((s) => ({ ...s, user: null })),
      setStore: (id) =>
        setState((s) => ({ ...s, storeId: id, cart: s.storeId === id ? s.cart : [] })),
      addToCart: (item) =>
        setState((s) => {
          const same = s.cart.find(
            (c) =>
              c.productId === item.productId &&
              c.weightKg === item.weightKg &&
              c.cut === item.cut &&
              c.cleaning === item.cleaning &&
              c.portion === item.portion,
          )
          if (same)
            return {
              ...s,
              cart: s.cart.map((c) => (c === same ? { ...c, qty: c.qty + item.qty, ack: item.ack } : c)),
            }
          return { ...s, cart: [...s.cart, { ...item, key: uid() }] }
        }),
      setQty: (key, qty) =>
        setState((s) => ({ ...s, cart: s.cart.map((c) => (c.key === key ? { ...c, qty: Math.max(1, Math.min(20, qty)) } : c)) })),
      removeItem: (key) => setState((s) => ({ ...s, cart: s.cart.filter((c) => c.key !== key) })),
      clearCart: () => setState((s) => ({ ...s, cart: [] })),
      placeOrder: (windowId) => {
        const store = findStore(state.storeId)!
        const win = PICKUP_WINDOWS.find((w) => w.id === windowId)!
        const d = new Date()
        const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
        const ref = `IQ-${store.code}-${ymd}-${uid().slice(0, 4)}`
        const total = state.cart.reduce((t, c) => t + c.unitPrice * c.qty, 0)
        let order: Order = {
          id: uid() + uid(),
          ref,
          customerId: state.user!.id,
          storeId: store.id,
          items: state.cart,
          total,
          pickup: { id: win.id, label: win.label, date: d.toDateString() },
          status: 'New',
          history: [{ status: 'New', at: now(), note: 'Order placed — pay in store at pickup' }],
          sms: [],
          createdAt: now(),
          updatedAt: now(),
        }
        order = sms(order, `Iqbal Foods: Order ${ref} confirmed at ${store.name}. Pickup today ${win.label}.`)
        setState((s) => ({ ...s, cart: [], orders: [order, ...s.orders] }))
        return order
      },
      cancelOrder: (id, reason) =>
        patchOrder(id, (o) => {
          const t = now()
          if (o.status === 'New' || o.status === 'Assigned') {
            const n: Order = {
              ...o,
              status: 'Cancelled',
              updatedAt: t,
              cancellation: { reason, requestedAt: t, outcome: 'approved' },
              history: [...o.history, { status: 'Cancelled', at: t, note: `Cancelled by customer — ${reason}` }],
            }
            return sms(n, `Iqbal Foods: Order ${o.ref} has been cancelled.`)
          }
          toast('Cancellation request sent to the store coordinator for approval.', 'info')
          return {
            ...o,
            updatedAt: t,
            cancellation: { reason, requestedAt: t, outcome: 'pending' },
            history: [...o.history, { status: 'Cancellation requested', at: t, note: reason }],
          }
        }),
      advanceOrder: (id) =>
        patchOrder(id, (o) => {
          const t = now()
          const store = findStore(o.storeId)
          // Pending cancellation: the demo coordinator approves it.
          if (o.cancellation?.outcome === 'pending') {
            const n: Order = {
              ...o,
              status: 'Cancelled',
              updatedAt: t,
              cancellation: { ...o.cancellation, outcome: 'approved' },
              history: [...o.history, { status: 'Cancelled', at: t, note: 'Cancellation approved by coordinator' }],
            }
            return sms(n, `Iqbal Foods: Your cancellation request for ${o.ref} was approved.`)
          }
          const next = NEXT[o.status]
          if (!next) return o
          const note = next === 'Assigned' ? 'Assigned to butcher Yusuf A.' : undefined
          let n: Order = { ...o, status: next, updatedAt: t, history: [...o.history, { status: next, at: t, note }] }
          const msg = SMS_FOR[next]
          if (msg) n = sms(n, msg(o.ref, store?.name ?? 'the store'))
          return n
        }),
      setDemoHour: (h) => setState((s) => ({ ...s, demoHour: h })),
    }
  }, [state, toasts, storePickerOpen, toast, patchOrder])

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>
}

export function useApp() {
  const c = useContext(AppCtx)
  if (!c) throw new Error('useApp must be used inside AppProvider')
  return c
}
