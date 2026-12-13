// Footer — copied from the original index.html footer, with
// broken links ("#", "abc.html") pointed at the correct routes.

import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">

        <div className="footer__brand">
          <span className="footer__logo">ELYRA</span>
          <span className="footer__hairline"></span>
        </div>

        <nav className="footer__nav">
          <div className="footer__col">
            <h3 className="footer__col-heading">Shop</h3>
            <ul className="footer__links">
              <li><Link to="/womenswear" className="footer__link">Womenswear</Link></li>
              <li><Link to="/menswear" className="footer__link">Menswear</Link></li>
              <li><Link to="/shoes" className="footer__link">Shoes</Link></li>
              <li><Link to="/bags" className="footer__link">Bags</Link></li>
              <li><Link to="/sunglasses" className="footer__link">Sunglasses</Link></li>
              <li><Link to="/makeup" className="footer__link">Makeup</Link></li>
              <li><Link to="/accessories" className="footer__link">Perfume</Link></li>
            </ul>
          </div>
          <div className="footer__col">
            <h3 className="footer__col-heading">About</h3>
            <ul className="footer__links">
              <li><Link to="/about" className="footer__link">About Us</Link></li>
              <li><Link to="/about" className="footer__link">The Drape</Link></li>
              <li><Link to="/about" className="footer__link">Craftsmanship</Link></li>
              <li><Link to="/#journal" className="footer__link">Journal</Link></li>
            </ul>
          </div>
          <div className="footer__col">
            <h3 className="footer__col-heading">Help</h3>
            <ul className="footer__links">
              <li><Link to="/contact" className="footer__link">Contact Us</Link></li>
              <li><Link to="/contact" className="footer__link">Orders &amp; Returns</Link></li>
              <li><Link to="/wishlist" className="footer__link">Wishlist</Link></li>
              <li><Link to="/login" className="footer__link">My Account</Link></li>
            </ul>
          </div>
        </nav>

      </div>
      <div className="footer__bottom">
        <p className="footer__copy">&copy; 2026 ELYRA. All rights reserved.</p>
        <nav className="footer__legal">
          <Link to="/privacy" className="footer__legal-link">Privacy</Link>
          <Link to="/terms" className="footer__legal-link">Terms</Link>
          <Link to="/cookies" className="footer__legal-link">Cookies</Link>
        </nav>
      </div>
    </footer>
  );
}
