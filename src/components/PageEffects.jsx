// PageEffects — React version of the remaining script.js features:
//   • 3-second loading screen (loader)
//   • scroll progress bar
//   • back-to-top button
//   • navbar "is-scrolled" class
//   • fade-in animations on scroll (IntersectionObserver)
// All IDs and class names match the original HTML so the
// original style.css keeps working unchanged.

import { useEffect, useRef, useState } from 'react';

export function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.classList.add('js-loaded');
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => {
      setDone(true);
      document.body.style.overflow = '';
    }, 3000);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = '';
    };
  }, []);

  if (done) return null;

  return (
    <div id="loader" className="loader">
      <div className="loader__inner">
        <span className="loader__logo">ELYRA</span>
        <span className="loader__tagline">The Drape</span>
        <div className="loader__bar"><div className="loader__fill"></div></div>
      </div>
    </div>
  );
}

export function ScrollProgress() {
  const ref = useRef(null);

  useEffect(() => {
    function onScroll() {
      const bar = ref.current;
      if (!bar) return;
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + '%';

      const nav = document.getElementById('nav');
      if (nav) nav.classList.toggle('is-scrolled', scrolled > 8);
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return <div id="scrollProgress" className="scroll-progress" ref={ref} />;
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 400);
    }
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <button
      id="backToTop"
      className={'back-to-top' + (visible ? ' visible' : '')}
      aria-label="Back to top"
      onClick={scrollTop}
    >
      ↑
    </button>
  );
}

// useScrollAnimate — call in a page component after it renders;
// it watches the same elements the original script.js watched
// and adds the "in-view" class when they enter the screen.
export function useScrollAnimate(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll(
      '.scroll-animate, .new-card, .manifesto__item, .pillar-card, .shop-card'
    );
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

// Toast — same look/behavior as the original cart page toast.
// Usage: const toast = useToast(); toast('Added to cart');
export function useToast() {
  const timerRef = useRef(null);

  return function (message) {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => el.classList.remove('show'), 2000);
  };
}
