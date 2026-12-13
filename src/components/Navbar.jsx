// Navbar — the same markup as index.html, with <a href="...html">
// replaced by React Router <Link to="...">. The theme toggle,
// hamburger, cart badge and profile chip behave exactly like the
// original script.js did.

import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import { useWishlist } from '../context/WishlistContext';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(() =>
    localStorage.getItem('theme') === 'light'
  );
  const { count } = useCart();
  const { count: wishCount } = useWishlist();
  const { user, signOut } = useUser();
  const location = useLocation();

  // Close the mobile menu whenever the page (route) changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Theme: original toggled body.light-mode / contact page used body.light.
  // We toggle BOTH so every original CSS rule applies.
  function toggleTheme() {
    const on = !light;
    setLight(on);
    document.body.classList.toggle('light-mode', on);
    document.body.classList.toggle('light', on);
    localStorage.setItem('theme', on ? 'light' : 'dark');
  }

  // Apply theme on first load too
  useEffect(() => {
    document.body.classList.toggle('light-mode', light);
    document.body.classList.toggle('light', light);
  }, [light]);

  const savedName = user ? user.name : null;

  return (
    <header className="nav" id="nav">
      <Link to="/" className="nav__logo">ELYRA</Link>

      <nav className={'nav__links' + (menuOpen ? ' open' : '')} id="navLinks">
        <NavLink to="/" end className="nav__link">Home</NavLink>
        <Link to="/#categories" className="nav__link">Shop</Link>
        <Link to="/#edit" className="nav__link">The Edit</Link>
        <NavLink to="/about" className="nav__link">About Us</NavLink>
        <NavLink to="/contact" className="nav__link">Contact</NavLink>
      </nav>

      <div className="nav__actions">
        {/* Dark / Light mode toggle */}
        <button
          className="nav__icon-btn"
          id="themeToggle"
          aria-label="Toggle theme"
          onClick={toggleTheme}
        >
          <svg className="icon-sun" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
          <svg className="icon-moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        </button>

        {/* Wishlist icon — links to the wishlist */}
        <Link to="/wishlist" className="nav__icon-btn" aria-label="Wishlist">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          {wishCount > 0 && <span className="nav__badge">{wishCount}</span>}
        </Link>

        {/* Bag icon — links to the cart */}
        <Link to="/cart" className="nav__icon-btn" aria-label="Cart">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          {count > 0 && <span className="nav__badge">{count}</span>}
        </Link>

        {/* Profile chip — shown when signed in */}
        {savedName ? (
          <div className="nav__profile visible" id="navProfile">
            <div className="nav__profile-avatar" id="navProfileAvatar">
              {savedName.charAt(0).toUpperCase()}
            </div>
            <span id="navProfileName">{savedName.split(' ')[0]}</span>
            <button
              onClick={signOut}
              style={{
                marginLeft: 8, fontSize: '.6rem', textTransform: 'uppercase',
                letterSpacing: '.08em', color: 'var(--grey)',
                background: 'none', border: 'none', cursor: 'pointer',
              }}
            >
              Sign Out
            </button>
          </div>
        ) : (
          <Link to="/login" className="nav__login-btn" id="navSignIn">Sign In</Link>
        )}

        {/* Hamburger for mobile */}
        <button
          className={'nav__hamburger' + (menuOpen ? ' open' : '')}
          id="hamburger"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
