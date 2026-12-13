// OrderConfirmation — shown after a successful order. Reads the
// last confirmed order from localStorage ("elyra_last_order").
// The cart has already been cleared by Checkout.placeOrder().

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fmt } from '../utils/format.js';

export default function OrderConfirmation() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      setOrder(JSON.parse(localStorage.getItem('elyra_last_order')));
    } catch {
      setOrder(null);
    }
  }, []);

  if (!order) {
    // No recent order — don't show a fake confirmation
    return (
      <main className="page-main">
        <div className="wish-empty">
          <div className="wish-empty__icon">✦</div>
          <h1 className="wish-empty__title">No recent order.</h1>
          <p className="wish-empty__sub">This page shows your confirmation right after an order is placed.</p>
          <Link to="/" className="btn-shop">Back to Home</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-main order-page">
      <div className="order-success">
        <div className="order-success__check">✓</div>
        <h1 className="order-success__title">Thank you, {order.name.split(' ')[0]}.</h1>
        <p className="order-success__sub">
          Your order has been confirmed{order.payment === 'online' ? ' — demo payment marked successful (no real charge)' : ' — payable on delivery'}.
        </p>
        <div className="order-id">
          <span className="order-id__label">Demo Order ID</span>
          <span className="order-id__value">{order.id}</span>
          <span className="order-id__date">{order.date}</span>
        </div>
      </div>

      <div className="order-details">
        <div className="order-details__col">
          <h2 className="checkout-review-heading">Items ordered</h2>
          <div className="cart-items">
            {order.items.map((i) => (
              <div key={i.id} className="cart-item">
                <img className="cart-item__img" src={i.img} alt={i.name} />
                <div>
                  <div className="cart-item__name">{i.name}</div>
                  <div className="cart-item__price">{fmt(i.price)} each × {i.qty}</div>
                </div>
                <div style={{ textAlign: 'right', fontWeight: 600, color: 'var(--gold)' }}>
                  {fmt(i.price * i.qty)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="order-details__col">
          <h2 className="checkout-review-heading">Summary</h2>
          <div className="cart-summary" style={{ position: 'static' }}>
            <div className="summary-row"><span>Subtotal</span><span>{fmt(order.subtotal)}</span></div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{order.shipping === 0 ? <span style={{ color: '#2ecc71' }}>Free</span> : fmt(order.shipping)}</span>
            </div>
            <div className="summary-row summary-row--total"><span>Total</span><span>{fmt(order.total)}</span></div>
            <p className="cart-summary__note">
              {order.payment === 'cod' ? 'Cash on Delivery' : 'Simulated online payment (demo)'}
            </p>
          </div>

          <h2 className="checkout-review-heading" style={{ marginTop: 28 }}>Delivery to</h2>
          <p style={{ color: 'var(--muted)', fontSize: '.84rem', lineHeight: 1.8 }}>
            {order.name}<br />
            {order.address}<br />
            {order.phone} · {order.email}
          </p>
        </div>
      </div>

      <div className="order-actions">
        <Link to="/" className="btn btn--gold">Continue Shopping</Link>
        <Link to="/womenswear" className="btn btn--outline">Browse New Arrivals</Link>
      </div>
    </main>
  );
}
