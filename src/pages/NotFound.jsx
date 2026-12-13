// NotFound — replaces the "abc.html" dead links of the original
// project: any unknown address now lands on a branded 404 page
// instead of a browser error.

import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="shop-grid-section scroll-animate" style={{ paddingTop: 120, paddingBottom: 120 }}>
      <h2 className="shop-grid-section__title">Page not found</h2>
      <p style={{ textAlign: 'center', color: 'var(--grey)', marginTop: 16 }}>
        The address you followed doesn't exist. (The original site had a
        few of these — every "abc.html" link is now fixed.)
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 32 }}>
        <Link to="/" className="btn btn--gold">Back to Home</Link>
      </div>
    </section>
  );
}
