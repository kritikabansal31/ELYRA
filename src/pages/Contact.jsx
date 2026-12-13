// Contact — ELYRA Contact Us page.
// Uses the proper page-hero / contact-body / contact-form / contact-info
// CSS classes defined in style.css. Includes a contact form with
// validation, four support category blocks, an FAQ section, and a
// LocalStorage-backed submission confirmation.

import { useState } from 'react';
import { useToast, useScrollAnimate } from '../components/PageEffects.jsx';

const SUBJECTS = [
  'General Enquiry',
  'Order Assistance',
  'Product Information',
  'Returns & Refunds',
  'Sizing Help',
  'Other',
];

const FAQ = [
  {
    q: 'How do I track my order?',
    a: 'Once your order is placed you will receive a confirmation with an order reference number. Use it to track progress from your order confirmation page.',
  },
  {
    q: 'What is the returns window?',
    a: 'ELYRA accepts returns within 30 days of delivery. Items must be unworn, with original tags attached. Start a return from your order confirmation.',
  },
  {
    q: 'Can I change or cancel my order?',
    a: 'Orders can be amended before they enter processing. Contact support with your order reference as early as possible.',
  },
  {
    q: 'Are the product images accurate?',
    a: 'We photograph every piece in controlled studio lighting. Colours may vary slightly between screens; material descriptions in each listing are the definitive reference.',
  },
  {
    q: 'Is this website a live store?',
    a: 'ELYRA is a demonstration fashion e-commerce project. No real transactions are processed and no orders are fulfilled. All cart and wishlist data is stored locally in your browser.',
  },
];

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const toast = useToast();
  useScrollAnimate();

  function validate() {
    const e = {};
    if (!name.trim()) e.name = 'Your name is required';
    if (!email.trim()) e.email = 'Email address is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = 'Enter a valid email address';
    if (!message.trim()) e.message = 'Please write a message';
    else if (message.trim().length < 10)
      e.message = 'Message should be at least 10 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit(ev) {
    ev.preventDefault();
    if (!validate()) {
      toast('Please complete the required fields');
      return;
    }

    const enquiries = JSON.parse(
      localStorage.getItem('elyra_enquiries') || '[]',
    );
    enquiries.push({
      name,
      email,
      subject,
      message,
      at: new Date().toISOString(),
    });
    localStorage.setItem('elyra_enquiries', JSON.stringify(enquiries));

    setSent(true);
    toast('✓ Enquiry saved');
  }

  function resetForm() {
    setName('');
    setEmail('');
    setSubject(SUBJECTS[0]);
    setMessage('');
    setErrors({});
    setSent(false);
  }

  return (
    <main className="page-main">
      {/* ── Hero ── */}
      <section className="page-hero contact-hero">
        <span className="page-hero__label">We are here for you</span>
        <h1 className="page-hero__title">Contact <em>Us</em></h1>
        <p className="page-hero__sub">
          Questions about an order, a product or just want to say hello —
          use the form below and we will get back to you.
        </p>
      </section>

      {/* ── Support categories ── */}
      <section className="contact-support-section scroll-animate">
        <p className="contact-support-eyebrow">How can we help?</p>
        <div className="contact-support-grid">
          <div className="contact-support-card">
            <span className="contact-support-card__icon">✦</span>
            <h3 className="contact-support-card__title">General Enquiries</h3>
            <p className="contact-support-card__text">
              Questions about ELYRA, our brand story or the collections.
            </p>
          </div>
          <div className="contact-support-card">
            <span className="contact-support-card__icon">◈</span>
            <h3 className="contact-support-card__title">Order Assistance</h3>
            <p className="contact-support-card__text">
              Help with placing, tracking or modifying an existing order.
            </p>
          </div>
          <div className="contact-support-card">
            <span className="contact-support-card__icon">◇</span>
            <h3 className="contact-support-card__title">Product Information</h3>
            <p className="contact-support-card__text">
              Sizing, materials, care instructions and styling guidance.
            </p>
          </div>
          <div className="contact-support-card">
            <span className="contact-support-card__icon">↩</span>
            <h3 className="contact-support-card__title">Returns &amp; Support</h3>
            <p className="contact-support-card__text">
              Initiating a return, exchange or raising a support request.
            </p>
          </div>
        </div>
      </section>

      {/* ── Form + Info ── */}
      <section className="contact-body scroll-animate">

        {/* Left: support info */}
        <aside className="contact-info">

          <div className="contact-info__block">
            <p className="contact-info__heading">Online Support</p>
            <p className="contact-info__text">
              ELYRA operates as an online-only fashion destination. All
              customer support is provided through this contact form and
              your order confirmation page.
            </p>
          </div>

          <div className="contact-info__block">
            <p className="contact-info__heading">Response Time</p>
            <p className="contact-info__text">
              This is a demonstration project — enquiries submitted via
              the form are saved locally in your browser. No real
              messages are sent or received.
            </p>
          </div>

          <div className="contact-info__block">
            <p className="contact-info__heading">Order Reference</p>
            <p className="contact-info__text">
              Have your order number ready when writing to us. It
              appears on your order confirmation page and starts with
              <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}> ELY-</span>.
            </p>
          </div>

          <div className="contact-info__block">
            <p className="contact-info__heading">Returns Window</p>
            <p className="contact-info__text">
              We accept returns within 30 days of delivery. Items must
              be unworn with original tags. Start a return from your
              order confirmation page.
            </p>
          </div>

          <div className="contact-info__block">
            <p className="contact-info__heading">Shipping</p>
            <p className="contact-info__text">
              Standard delivery is available on all orders. Express and
              next-day options are shown at checkout based on your
              delivery address.
            </p>
          </div>

        </aside>

        {/* Right: form */}
        <div className="contact-form-wrap">
          <h2 className="contact-form-heading">Send us a message</h2>

          {sent ? (
            <div className="contact-success-box">
              <div className="contact-success-box__check">✓</div>
              <h3 className="contact-success-box__title">
                Thank you, {name.split(' ')[0]}!
              </h3>
              <p className="contact-success-box__body">
                Your enquiry has been saved successfully in this demo.
                In a live store, our team would respond within one
                business day.
              </p>
              <button className="btn-secondary" onClick={resetForm}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit} noValidate>

              <div className="form-group">
                <label className="form-label" htmlFor="cName">
                  Your name *
                </label>
                <input
                  className="form-input"
                  id="cName"
                  type="text"
                  placeholder="Ananya Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                {errors.name && (
                  <p className="contact-field-error">{errors.name}</p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="cEmail">
                  Email address *
                </label>
                <input
                  className="form-input"
                  id="cEmail"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && (
                  <p className="contact-field-error">{errors.email}</p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="cSubject">
                  Subject
                </label>
                <select
                  className="form-input form-select"
                  id="cSubject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                >
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="cMsg">
                  Message *
                </label>
                <textarea
                  className="form-input"
                  id="cMsg"
                  rows="6"
                  placeholder="How can we help you today?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  style={{ resize: 'vertical', width: '100%' }}
                />
                {errors.message && (
                  <p className="contact-field-error">{errors.message}</p>
                )}
              </div>

              <button className="btn-primary" type="submit">
                Send Message
              </button>

            </form>
          )}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="contact-faq-section scroll-animate">
        <p className="contact-support-eyebrow">Frequently Asked</p>
        <h2 className="contact-faq-title">Common Questions</h2>
        <div className="contact-faq-list">
          {FAQ.map((item, i) => (
            <div
              key={i}
              className={'contact-faq-item' + (openFaq === i ? ' open' : '')}
            >
              <button
                className="contact-faq-item__q"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                aria-expanded={openFaq === i}
              >
                <span>{item.q}</span>
                <span className="contact-faq-item__chevron">
                  {openFaq === i ? '−' : '+'}
                </span>
              </button>
              {openFaq === i && (
                <p className="contact-faq-item__a">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
