import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { findStore } from '../data/stores'
import { pic } from '../data/images'
import { kg, money } from '../lib/utils'
import { IconPin, IconTrash } from '../components/Art'

export default function Cart() {
  const { cart, storeId, setQty, removeItem, clearCart, user, openStorePicker } = useApp()
  const store = findStore(storeId)
  const nav = useNavigate()
  const total = cart.reduce((t, c) => t + c.unitPrice * c.qty, 0)

  if (!cart.length)
    return (
      <section className="container narrow page-pad center">
        <h1 className="page-title">Your cart is empty</h1>
        <p className="muted">Pick a store and add some fresh cuts to get started.</p>
        <Link to="/shop" className="btn btn-maroon">Browse products</Link>
      </section>
    )

  return (
    <section className="container page-pad">
      <h1 className="page-title">Your Cart</h1>
      <div className="store-strip">
        <IconPin width={16} /> Pickup store: <strong>{store?.name}</strong> — {store?.address}
        <button className="link-btn" onClick={() => openStorePicker(true)}>Change</button>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((c) => (
            <article key={c.key} className="cart-item">
              <img src={pic(c.image, 300)} alt="" />
              <div className="cart-item-body">
                <h3><Link to={`/product/${c.productId}`}>{c.name}</Link></h3>
                <p className="muted small">SKU {c.sku}</p>
                <dl className="spec">
                  <div><dt>Weight</dt><dd>{c.weightLabel}</dd></div>
                  <div><dt>Cut</dt><dd>{c.cut}</dd></div>
                  <div><dt>Cleaning</dt><dd>{c.cleaning} ({c.cleaningLossPct}%)</dd></div>
                  <div><dt>Portion</dt><dd>{c.portion}</dd></div>
                  <div><dt>Est. after cleaning</dt><dd>≈ {kg(c.estCleanKg)}</dd></div>
                  <div><dt>Price</dt><dd>{money(c.unitPrice)} <small className="muted">({money(c.pricePerKg)}/kg)</small></dd></div>
                </dl>
              </div>
              <div className="cart-item-side">
                <div className="qty" role="group" aria-label={`Quantity for ${c.name}`}>
                  <button onClick={() => setQty(c.key, c.qty - 1)} aria-label="Decrease quantity">−</button>
                  <output>{c.qty}</output>
                  <button onClick={() => setQty(c.key, c.qty + 1)} aria-label="Increase quantity">+</button>
                </div>
                <strong className="line-total">{money(c.unitPrice * c.qty)}</strong>
                <button className="link-btn danger" onClick={() => removeItem(c.key)}>
                  <IconTrash width={14} /> Remove
                </button>
              </div>
            </article>
          ))}
          <button className="link-btn" onClick={() => window.confirm('Remove all items from your cart?') && clearCart()}>Clear cart</button>
        </div>

        <aside className="summary-card">
          <h2>Order summary</h2>
          <div className="sum-row"><span>Items</span><span>{cart.reduce((n, c) => n + c.qty, 0)}</span></div>
          <div className="sum-row"><span>Subtotal</span><span>{money(total)}</span></div>
          <div className="sum-row muted"><span>Payment</span><span>In store at pickup</span></div>
          <div className="sum-row total"><span>Order total</span><span>{money(total)}</span></div>
          <button className="btn btn-maroon block" onClick={() => nav(user ? '/checkout' : '/signin?next=/checkout')}>
            {user ? 'Choose pickup time' : 'Sign in to checkout'}
          </button>
          <Link to="/shop" className="btn btn-ghost block">Continue shopping</Link>
        </aside>
      </div>
    </section>
  )
}
