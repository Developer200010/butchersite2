import { useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { useApp, type OrderStatus } from '../context/AppContext'
import { findStore } from '../data/stores'
import { pic } from '../data/images'
import { kg, money } from '../lib/utils'

const FLOW: OrderStatus[] = ['New', 'Assigned', 'In Process', 'Ready for Pickup', 'Complete']
const fmt = (iso: string) => new Date(iso).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short' })
const statusClass = (s: string) => `status status-${s.toLowerCase().replace(/\s+/g, '-')}`

export function OrdersList() {
  const { user, orders } = useApp()
  if (!user) return <Navigate to="/signin?next=/orders" replace />
  const mine = orders.filter((o) => o.customerId === user.id)
  const current = mine.filter((o) => !['Complete', 'Cancelled', 'Missed Pickup'].includes(o.status))
  const past = mine.filter((o) => !current.includes(o))

  const row = (o: (typeof mine)[number]) => (
    <Link key={o.id} to={`/orders/${o.id}`} className="order-row">
      <div>
        <strong>{o.ref}</strong>
        <span className="muted small">{findStore(o.storeId)?.name} · {fmt(o.createdAt)}</span>
      </div>
      <span className="muted small hide-sm">{o.items.length} item{o.items.length > 1 ? 's' : ''} · Pickup {o.pickup.label}</span>
      <span className={statusClass(o.status)}>{o.status}</span>
      <strong>{money(o.total)}</strong>
    </Link>
  )

  return (
    <section className="container page-pad">
      <h1 className="page-title">My Orders</h1>
      <p className="muted">Signed in as {user.name} · {user.phone}</p>
      {mine.length === 0 ? (
        <div className="empty">
          <h3>No orders yet</h3>
          <p className="muted">When you place an order it will appear here so you can track it.</p>
          <Link to="/shop" className="btn btn-maroon">Start shopping</Link>
        </div>
      ) : (
        <>
          <h2 className="sub-h">Current orders</h2>
          {current.length ? <div className="order-rows">{current.map(row)}</div> : <p className="muted">No active orders.</p>}
          <h2 className="sub-h">Previous orders</h2>
          {past.length ? <div className="order-rows">{past.map(row)}</div> : <p className="muted">No previous orders.</p>}
        </>
      )}
    </section>
  )
}

const REASONS = ['Ordered by mistake', 'Need to change items', "Can't make the pickup time", 'Found a better option', 'Other']

export function OrderDetail() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const { orders, user, cancelOrder, advanceOrder } = useApp()
  const [reason, setReason] = useState(REASONS[0])
  const [showCancel, setShowCancel] = useState(false)
  if (!user) return <Navigate to="/signin" replace />
  const o = orders.find((x) => x.id === id && x.customerId === user.id)
  if (!o)
    return (
      <section className="container narrow page-pad">
        <h1>Order not found</h1>
        <Link to="/orders" className="btn btn-navy">My orders</Link>
      </section>
    )
  const store = findStore(o.storeId)
  const idx = FLOW.indexOf(o.status)
  const finished = ['Complete', 'Cancelled', 'Missed Pickup'].includes(o.status)
  const canCancel = ['New', 'Assigned', 'In Process', 'Ready for Pickup'].includes(o.status) && o.cancellation?.outcome !== 'pending'
  const needsApproval = o.status === 'In Process' || o.status === 'Ready for Pickup'

  return (
    <section className="container page-pad order-detail">
      {params.get('placed') && (
        <div className="confirm-hero">
          <span className="confirm-tick" aria-hidden="true">✓</span>
          <div>
            <h1>Thank you, your order is placed!</h1>
            <p>Order reference <strong>{o.ref}</strong>. We've sent a confirmation SMS to {user.phone}.</p>
          </div>
        </div>
      )}

      <div className="order-head">
        <div>
          <p className="kicker">Order</p>
          <h2 className="page-title">{o.ref}</h2>
          <p className="muted">Placed {fmt(o.createdAt)} · Last update {fmt(o.updatedAt)}</p>
        </div>
        <span className={statusClass(o.status)}>{o.status}</span>
      </div>

      {o.status !== 'Cancelled' ? (
        <ol className="tracker" aria-label="Order progress">
          {FLOW.map((s, n) => (
            <li key={s} className={n < idx || o.status === 'Complete' ? 'done' : n === idx ? 'current' : ''}>
              <span className="tracker-dot" />
              <span>{s}</span>
            </li>
          ))}
        </ol>
      ) : (
        <div className="alert alert-warn">This order was cancelled{o.cancellation ? ` — ${o.cancellation.reason}` : ''}.</div>
      )}

      {o.cancellation?.outcome === 'pending' && (
        <div className="alert alert-info">Your cancellation request is awaiting approval from the store coordinator.</div>
      )}

      <div className="cart-layout">
        <div className="panel">
          <h2>Items</h2>
          {o.items.map((c) => (
            <div key={c.key} className="order-item">
              <img src={pic(c.image, 200)} alt="" />
              <div>
                <strong>{c.qty} × {c.name}</strong>
                <span className="muted small">SKU {c.sku} · {c.weightLabel} · {c.cut} · {c.cleaning} · {c.portion}</span>
                <span className="muted small">≈ {kg(c.estCleanKg)} after cleaning · accepted ±{c.ack.weightVariationPct}% / {c.ack.cleaningLossPct}% loss</span>
              </div>
              <strong>{money(c.unitPrice * c.qty)}</strong>
            </div>
          ))}
          <div className="sum-row total"><span>Total (pay in store)</span><span>{money(o.total)}</span></div>
        </div>

        <aside>
          <div className="summary-card">
            <h2>Pickup</h2>
            <p><strong>{store?.name}</strong><br /><span className="muted">{store?.address}</span></p>
            <p><strong>{o.pickup.label}</strong><br /><span className="muted">{o.pickup.date}</span></p>

            {canCancel && !showCancel && (
              <button className="btn btn-ghost block" onClick={() => setShowCancel(true)}>
                {needsApproval ? 'Request cancellation' : 'Cancel order'}
              </button>
            )}
            {showCancel && canCancel && (
              <div className="cancel-box">
                <label htmlFor="reason">Reason for cancelling</label>
                <select id="reason" value={reason} onChange={(e) => setReason(e.target.value)}>
                  {REASONS.map((r) => <option key={r}>{r}</option>)}
                </select>
                {needsApproval && <p className="muted small">Your order is already being prepared, so the store needs to approve this.</p>}
                <div className="row-gap">
                  <button className="btn btn-sm btn-ghost" onClick={() => setShowCancel(false)}>Keep order</button>
                  <button className="btn btn-sm btn-maroon" onClick={() => { cancelOrder(o.id, reason); setShowCancel(false) }}>
                    {needsApproval ? 'Send request' : 'Confirm cancel'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {!finished && (
            <div className="demo-box">
              <p><strong>Demo only:</strong> simulate the store coordinator's next action to see status updates and SMS.</p>
              <button className="btn btn-sm btn-navy" onClick={() => advanceOrder(o.id)}>
                {o.cancellation?.outcome === 'pending' ? 'Approve cancellation' : 'Advance status →'}
              </button>
            </div>
          )}

          <div className="panel">
            <h2>Timeline</h2>
            <ul className="timeline">
              {[...o.history].reverse().map((h, n) => (
                <li key={n}>
                  <strong>{h.status}</strong>
                  <span className="muted small">{fmt(h.at)}{h.note ? ` — ${h.note}` : ''}</span>
                </li>
              ))}
            </ul>
            <h3 className="sub-h">SMS sent</h3>
            <ul className="timeline sms">
              {[...o.sms].reverse().map((s, n) => (
                <li key={n}><span className="small">{s.text}</span><span className="muted small">{fmt(s.at)}</span></li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}
