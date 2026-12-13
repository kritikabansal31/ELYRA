// Cart — the original cart & checkout page (contact.html),
// converted 1:1: item list, +/- quantity, remove, subtotal,
// shipping (free above ₹5,000), total, checkout toast.

import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/PageEffects.jsx';
import { fmt } from '../utils/format.js';

export default function Cart() {
  const { cart, changeQty, removeItem, count } = useCart();
  const toast = useToast();
  const navigate = useNavigate();

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 5000 ? 0 : 199;
  const total = subtotal + shipping;

  // The order is no longer placed here — the multi-step
  // checkout (/checkout) collects delivery + payment first.
  function goToCheckout() {
    if (cart.length === 0) return;
    navigate('/checkout');
  }

  if (cart.length === 0) {
    return (
      <div className="cart-page" id="cartPage">
        <div>
          <Link to="/" className="cart-back">← Continue Shopping</Link>
          <div className="cart-empty">
            <div className="cart-empty__icon">🛍</div>
            <div className="cart-empty__text">Your cart is empty.</div>
            <div className="cart-empty__sub">Add some beautiful pieces to get started.</div>
            <Link to="/" className="btn-shop">Shop Now</Link>
          </div>
        </div>
        <div></div>
      </div>
    );
  }

  return (
    <div className="cart-page" id="cartPage">
      <div id="cartLeft">
        <Link to="/" className="cart-back">← Continue Shopping</Link>
        <h1 className="cart-heading">
          Your Cart <span style={{ fontSize: '.6em', color: 'var(--muted)', fontFamily: 'var(--sans)' }}>({count} items)</span>
        </h1>
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item" data-id={item.id}>
              <img className="cart-item__img" src={item.img} alt={item.name} />
              <div>
                <div className="cart-item__name">{item.name}</div>
                <div className="cart-item__price">{fmt(item.price)} each</div>
                <div className="cart-item__qty">
                  <button className="qty-btn" onClick={() => changeQty(item.id, -1)}>−</button>
                  <span className="qty-num">{item.qty}</span>
                  <button className="qty-btn" onClick={() => changeQty(item.id, 1)}>+</button>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 600, color: 'var(--gold)', marginBottom: 12 }}>
                  {fmt(item.price * item.qty)}
                </div>
                <button className="cart-item__remove" onClick={() => { removeItem(item.id); toast('Item removed'); }}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div id="cartRight">
        <div className="cart-summary">
          <div className="cart-summary__title">Order Summary</div>
          <div className="summary-row"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? <span style={{ color: '#2ecc71' }}>Free</span> : fmt(shipping)}</span>
          </div>
          <div className="summary-row summary-row--total"><span>Total</span><span>{fmt(total)}</span></div>
          <button className="btn-checkout" onClick={goToCheckout}>Proceed to Checkout</button>
          <p className="cart-summary__note">Free shipping on orders above ₹5,000.<br />Secure checkout. 30-day returns.</p>
        </div>
      </div>
    </div>
  );
}
