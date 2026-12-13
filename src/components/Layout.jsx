// Layout — wraps every page with the shared Navbar, Footer,
// loading screen and scroll effects (exactly like the original
// pages, which all shared the same header/footer/script.js).

import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { Loader, ScrollProgress, BackToTop } from './PageEffects';
import { useEffect } from 'react';

export default function Layout() {
  const location = useLocation();

  // Scroll to top on every page change (a browser would do this
  // automatically when jumping between .html files). If the URL
  // contains a #section (like /#edit), scroll to that instead —
  // same behaviour as the old "#categories" links.
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <>
      <Loader />
      <ScrollProgress />
      <BackToTop />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
