import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { findStore } from '../data/stores'
import { PICKUP_WINDOWS, kg, money, nowHour, windowState } from '../lib/utils'
import { IconClock, IconPin } from '../components/Art'

export default function Checkout() {
  const { cart, storeId, user, placeOrder, demoHour, setDemoHour, toast } = useApp()
  const store = findStore(storeId)
  const nav = useNavigate()
  const [win, setWin] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!user) return <Navigate to="/signin?next=/checkout" replace />
  if (!cart.length || !store) return <Navigate to="/cart" replace />

  const hour = demoHour ?? nowHour()
  const states = PICKUP_WINDOWS.map((w) => ({ w, st: windowState(w, hour) }))
  const anyOpen = states.some((s) => s.st === 'open')
  const total = cart.reduce((t, c) => t + c.unitPrice * c.qty, 0)

  const submit = () => {
    setError(null)
    // Re-check store status at submission time: paused stores block even users already at checkout.
    const live = findStore(store.id)
    if (!live?.acceptingOrders) {
      setError(live?.pausedReason ?? 'This store is not accepting orders right now.')
      return
    }
    if (!win || windowState(PICKUP_WINDOWS.find((w) => w.id === win)!, demoHour ?? nowHour()) !== 'open') {
      setError('Please choose an available pickup window.')
      return
    }
    setSubmitting(true)
    window.setTimeout(() => {
      const o = placeOrder(win)
      toast('Order placed successfully!', 'success')
      nav(`/orders/${o.id}?placed=1`)
    }, 700)
  }

  return (
    <section className="container page-pad">
      <h1 className="page-title">Checkout</h1>
      <ol className="checkout-steps" aria-label="Checkout progress">
        <li className="done">Cart</li>
        <li className="current">Pickup &amp; review</li>
        <li>Confirmation</li>
      </ol>

      <div className="cart-layout">
        <div>
          <div className="panel">
            <h2><IconPin width={18} /> Pickup store</h2>
            <p><strong>{store.name}</strong><br /><span className="muted">{store.address} · {store.phone}</span></p>
            {!store.acceptingOrders && (
              <div className="alert alert-warn" role="alert">
                <strong>Orders paused.</strong> {store.pausedReason}
              </div>
            )}
          </div>

          <fieldset className="panel">
            <legend><h2><IconClock width={18} /> Choose a pickup window — today</h2></legend>
            <p className="muted small">Past windows and the window currently in progress can't be selected.</p>
            <div className="windows">
              {states.map(({ w, st }) => (
                <label key={w.id} className={`window ${st} ${win === w.id ? 'on' : ''}`}>
                  <input type="radio" name="pickup" value={w.id} disabled={st !== 'open'} checked={win === w.id} onChange={() => setWin(w.id)} />
                  <span>{w.label}</span>
                  <small>{st === 'open' ? 'Available' : st === 'current' ? 'In progress' : 'Passed'}</small>
                </label>
              ))}
            </div>
            {!anyOpen && (
              <div className="alert alert-info">
                All of today's pickup windows have passed. Next-day booking isn't available yet.
                <br />
                <button className="link-btn" onClick={() => setDemoHour(9)}>Demo: simulate 9:00 AM to test the flow</button>
              </div>
            )}
            {demoHour != null && (
              <p className="muted small">
                Demo clock active ({demoHour}:00). <button className="link-btn" onClick={() => setDemoHour(null)}>Use real time</button>
              </p>
            )}
          </fieldset>

          <div className="panel">
            <h2>Review items</h2>
            <ul className="review-list">
              {cart.map((c) => (
                <li key={c.key}>
                  <div>
                    <strong>{c.qty} × {c.name}</strong>
                    <span className="muted small">
                      {c.sku} · {c.weightLabel} · {c.cut} · {c.cleaning} · {c.portion} · ≈ {kg(c.estCleanKg)} after cleaning
                    </span>
                    <span className="small ack-note">✓ Accepted ±{c.ack.weightVariationPct}% weight variation & {c.ack.cleaningLossPct}% cleaning loss</span>
                  </div>
                  <span>{money(c.unitPrice * c.qty)}</span>
                </li>
              ))}
            </ul>
            <Link to="/cart" className="link-btn">Edit cart</Link>
          </div>
        </div>

        <aside className="summary-card">
          <h2>Order total</h2>
          <div className="sum-row"><span>Subtotal</span><span>{money(total)}</span></div>
          <div className="sum-row"><span>Pickup</span><span>{win ? PICKUP_WINDOWS.find((w) => w.id === win)!.label : '—'}</span></div>
          <div className="sum-row"><span>Customer</span><span>{user.name}</span></div>
          <div className="sum-row total"><span>Total</span><span>{money(total)}</span></div>
          <p className="muted small">No online payment. You'll pay at the counter when you collect your order.</p>
          {error && <div className="alert alert-error" role="alert">{error}</div>}
          <button className="btn btn-maroon block" onClick={submit} disabled={submitting || !win}>
            {submitting ? 'Placing order…' : 'Place order'}
          </button>
        </aside>
      </div>
    </section>
  )
}
