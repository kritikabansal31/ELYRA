// Checkout — a 4-step process:
//   1. Customer information (name, email, phone)
//   2. Delivery information (street, city, state, PIN)
//   3. Payment method (Cash on Delivery or SIMULATED online payment)
//   4. Order review → place order
// The cart is read from the existing CartContext and cleared
// only after the order is confirmed. The simulated payment is
// clearly labelled as a demo — no real payment is processed.

import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/PageEffects.jsx';
import { fmt } from '../utils/format.js';

const STEPS = ['Customer', 'Delivery', 'Payment', 'Review'];

export default function Checkout() {
  const { cart, changeQty, removeItem, count, subtotal, clearCart } = useCart();
  const toast = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState('');

  // form data
  const [info, setInfo] = useState({
    name: '', email: '', phone: '',
    street: '', city: '', state: '', pin: '',
    payment: 'cod',
    card: '',
  });

  // Guard: nothing to check out
  useEffect(() => {
    if (cart.length === 0 && !paying) {
      // allow the page to show the empty state, do not redirect
    }
  }, [cart.length, paying]);

  const shipping = subtotal >= 5000 ? 0 : 199;
  const total = subtotal + shipping;

  function set(field, value) {
    setInfo((p) => ({ ...p, [field]: value }));
    setErrors((p) => ({ ...p, [field]: undefined }));
  }

  function validateStep(s) {
    const e = {};
    if (s === 0) {
      if (!info.name.trim()) e.name = 'Full name is required';
      if (!info.email.trim()) e.email = 'Email is required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.email)) e.email = 'Enter a valid email address';
      if (!info.phone.trim()) e.phone = 'Phone number is required';
      else if (!/^[0-9]{10}$/.test(info.phone.replace(/\D/g, ''))) e.phone = 'Enter a 10-digit phone number';
    }
    if (s === 1) {
      if (!info.street.trim()) e.street = 'House / street address is required';
      if (!info.city.trim()) e.city = 'City is required';
      if (!info.state.trim()) e.state = 'State is required';
      if (!info.pin.trim()) e.pin = 'PIN code is required';
      else if (!/^[1-9][0-9]{5}$/.test(info.pin)) e.pin = 'Enter a valid 6-digit PIN code';
    }
    if (s === 2) {
      if (info.payment === 'online') {
        const digits = info.card.replace(/\D/g, '');
        if (digits.length < 12) e.card = 'Enter the demo card number (12+ digits)';
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (!validateStep(step)) { toast('Please complete the required fields'); return; }
    setStep((s) => s + 1);
    window.scrollTo(0, 0);
  }

  function back() {
    setStep((s) => s - 1);
    window.scrollTo(0, 0);
  }

  // ── Order placement ──
  function buildOrder() {
    return {
      id: 'ELYRA-' + Date.now().toString(36).toUpperCase() + '-' + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toLocaleString('en-IN'),
      items: cart.map((i) => ({ ...i })),
      subtotal, shipping, total,
      name: info.name,
      email: info.email,
      phone: info.phone,
      address: `${info.street}, ${info.city}, ${info.state} — ${info.pin}`,
      payment: info.payment,
    };
  }

  function confirmOrder() {
    if (info.payment === 'cod') {
      placeOrder();
    } else {
      // Simulated online payment — a card number ending in 0000
      // simulates a FAILED payment for the demo. No real money moves.
      const digits = info.card.replace(/\D/g, '');
      setPaying(true);
      setPayError('');
      setTimeout(() => {
        if (digits.endsWith('0000')) {
          setPaying(false);
          setPayError('Demo payment declined (card ending 0000 is set up to fail). Please try another demo card or choose Cash on Delivery.');
          toast('Demo payment failed — order not placed');
        } else {
          placeOrder();
        }
      }, 1600);
    }
  }

  function placeOrder() {
    const order = buildOrder();
    localStorage.setItem('elyra_last_order', JSON.stringify(order));
    const orders = JSON.parse(localStorage.getItem('elyra_orders') || '[]');
    orders.push(order);
    localStorage.setItem('elyra_orders', JSON.stringify(orders));
    clearCart(); // only AFTER the order is confirmed
    navigate('/order-confirmation');
  }

  // ── Empty cart ──
  if (cart.length === 0 && !paying) {
    return (
      <main className="page-main">
        <div className="wish-empty">
          <div className="wish-empty__icon">🛍</div>
          <h1 className="wish-empty__title">Nothing to check out.</h1>
          <p className="wish-empty__sub">Your cart is empty — add some pieces first.</p>
          <Link to="/" className="btn-shop">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-main checkout-page">
      <section className="shop-hero">
        <Link to="/cart" className="shop-hero__back">← Back to Cart</Link>
        <span className="shop-hero__label">Secure checkout</span>
        <h1 className="shop-hero__title">Checkout</h1>
        <p className="shop-hero__count">Step {step + 1} of 4 — {STEPS[step]}</p>
      </section>

      {/* Step indicator */}
      <div className="checkout-steps">
        {STEPS.map((label, i) => (
          <div key={label} className={'checkout-step' + (i === step ? ' active' : '') + (i < step ? ' done' : '')}>
            <span className="checkout-step__num">{i < step ? '✓' : i + 1}</span>
            <span className="checkout-step__label">{label}</span>
          </div>
        ))}
      </div>

      <div className="checkout-body">
        <div className="checkout-form-wrap">
          {/* ── STEP 1: Customer ── */}
          {step === 0 && (
            <div className="auth-form checkout-form">
              <h2 className="checkout-form__title">Customer Information</h2>
              <div className="form-group">
                <label className="form-label" htmlFor="coName">Full name *</label>
                <input className="form-input" id="coName" type="text" placeholder="Ananya Sharma"
                  value={info.name} onChange={(e) => set('name', e.target.value)} style={{ width: '100%' }} />
                {errors.name && <p className="checkout-error">{errors.name}</p>}
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="coEmail">Email address *</label>
                <input className="form-input" id="coEmail" type="email" placeholder="you@example.com"
                  value={info.email} onChange={(e) => set('email', e.target.value)} style={{ width: '100%' }} />
                {errors.email && <p className="checkout-error">{errors.email}</p>}
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="coPhone">Phone number *</label>
                <input className="form-input" id="coPhone" type="tel" placeholder="9876543210"
                  value={info.phone} onChange={(e) => set('phone', e.target.value)} style={{ width: '100%' }} />
                {errors.phone && <p className="checkout-error">{errors.phone}</p>}
              </div>
            </div>
          )}

          {/* ── STEP 2: Delivery ── */}
          {step === 1 && (
            <div className="auth-form checkout-form">
              <h2 className="checkout-form__title">Delivery Information</h2>
              <div className="form-group">
                <label className="form-label" htmlFor="coStreet">House no. / Street address *</label>
                <input className="form-input" id="coStreet" type="text" placeholder="14, Lodhi Road"
                  value={info.street} onChange={(e) => set('street', e.target.value)} style={{ width: '100%' }} />
                {errors.street && <p className="checkout-error">{errors.street}</p>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="coCity">City *</label>
                  <input className="form-input" id="coCity" type="text" placeholder="New Delhi"
                    value={info.city} onChange={(e) => set('city', e.target.value)} />
                  {errors.city && <p className="checkout-error">{errors.city}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="coState">State *</label>
                  <input className="form-input" id="coState" type="text" placeholder="Delhi"
                    value={info.state} onChange={(e) => set('state', e.target.value)} />
                  {errors.state && <p className="checkout-error">{errors.state}</p>}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="coPin">PIN code *</label>
                <input className="form-input" id="coPin" type="text" placeholder="110003" maxLength="6"
                  value={info.pin} onChange={(e) => set('pin', e.target.value)} style={{ width: '100%' }} />
                {errors.pin && <p className="checkout-error">{errors.pin}</p>}
              </div>
            </div>
          )}

          {/* ── STEP 3: Payment ── */}
          {step === 2 && (
            <div className="auth-form checkout-form">
              <h2 className="checkout-form__title">Payment Method</h2>

              <label className={'checkout-pay-option' + (info.payment === 'cod' ? ' selected' : '')}>
                <input type="radio" name="payment" checked={info.payment === 'cod'}
                  onChange={() => set('payment', 'cod')} />
                <span className="checkout-pay-option__body">
                  <span className="checkout-pay-option__name">Cash on Delivery</span>
                  <span className="checkout-pay-option__sub">Pay in cash when your order arrives at your door.</span>
                </span>
              </label>

              <label className={'checkout-pay-option' + (info.payment === 'online' ? ' selected' : '')}>
                <input type="radio" name="payment" checked={info.payment === 'online'}
                  onChange={() => set('payment', 'online')} />
                <span className="checkout-pay-option__body">
                  <span className="checkout-pay-option__name">
                    Online Payment <span className="checkout-demo-tag">SIMULATED — DEMO ONLY</span>
                  </span>
                  <span className="checkout-pay-option__sub">
                    A fake card screen is shown next. No real payment happens and no real
                    card details are ever charged. Card ending in 0000 simulates a failure.
                  </span>
                </span>
              </label>

              {info.payment === 'online' && (
                <div className="form-group" style={{ marginTop: 18 }}>
                  <label className="form-label" htmlFor="coCard">Demo card number *</label>
                  <input className="form-input" id="coCard" type="text" placeholder="4242 4242 4242 4242"
                    value={info.card} onChange={(e) => set('card', e.target.value)} style={{ width: '100%' }} />
                  <p className="checkout-hint">Any 12+ digit number works. Ending in 0000 → demo decline.</p>
                  {errors.card && <p className="checkout-error">{errors.card}</p>}
                </div>
              )}

              {payError && <p className="checkout-error checkout-error--box">{payError}</p>}
            </div>
          )}

          {/* ── STEP 4: Review ── */}
          {step === 3 && (
            <div className="auth-form checkout-form">
              <h2 className="checkout-form__title">Order Review</h2>

              <div className="checkout-review-items">
                {cart.map((i) => (
                  <div key={i.id} className="cart-item">
                    <img className="cart-item__img" src={i.img} alt={i.name} />
                    <div>
                      <div className="cart-item__name">{i.name}</div>
                      <div className="cart-item__price">{fmt(i.price)} each</div>
                      <div className="cart-item__qty">
                        <button className="qty-btn" onClick={() => changeQty(i.id, -1)}>−</button>
                        <span className="qty-num">{i.qty}</span>
                        <button className="qty-btn" onClick={() => changeQty(i.id, 1)}>+</button>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 600, color: 'var(--gold)', marginBottom: 12 }}>
                        {fmt(i.price * i.qty)}
                      </div>
                      <button className="cart-item__remove" onClick={() => removeItem(i.id)}>Remove</button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="checkout-review-block">
                <h3 className="checkout-review-heading">Deliver to</h3>
                <p>{info.name} · {info.phone}</p>
                <p>{info.street}, {info.city}, {info.state} — {info.pin}</p>
              </div>

              <div className="checkout-review-block">
                <h3 className="checkout-review-heading">Payment method</h3>
                <p>
                  {info.payment === 'cod'
                    ? 'Cash on Delivery — pay when your order arrives.'
                    : 'Simulated online payment (demo — no real charge)'}
                </p>
              </div>

              <button
                className="btn-checkout"
                disabled={paying}
                onClick={confirmOrder}
              >
                {paying
                  ? 'Processing demo payment…'
                  : info.payment === 'cod'
                    ? `Place Order — ${fmt(total)} (Cash on Delivery)`
                    : `Pay ${fmt(total)} — SIMULATED (Demo)`}
              </button>

              {paying && <p className="checkout-hint">Demo payment processing — no real transaction is taking place.</p>}
              {payError && <p className="checkout-error checkout-error--box">{payError}</p>}
            </div>
          )}

          {/* Nav buttons */}
          <div className="checkout-nav">
            {step > 0 && <button className="btn btn--outline" onClick={back}>← Back</button>}
            {step < 3 && <button className="btn btn--gold" onClick={next}>Continue →</button>}
          </div>
        </div>

        {/* Order summary side (always visible) */}
        <div className="cart-summary">
          <div className="cart-summary__title">Order Summary</div>
          <div className="summary-row"><span>Items</span><span>{count}</span></div>
          <div className="summary-row"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? <span style={{ color: '#2ecc71' }}>Free</span> : fmt(shipping)}</span>
          </div>
          <div className="summary-row summary-row--total"><span>Total</span><span>{fmt(total)}</span></div>
          <p className="cart-summary__note">Free shipping on orders above ₹5,000.<br />Secure checkout. 30-day returns.</p>
        </div>
      </div>
    </main>
  );
}
