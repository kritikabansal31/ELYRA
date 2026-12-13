// HeroSlider — the original 4-slide auto-playing hero.
// Backgrounds come from style.css (.slide--1 … .slide--4),
// exactly like the original homepage.

import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';

const SLIDES = [
  {
    label: 'New Season — Look 01',
    headlineA: 'Held in a',
    headlineB: 'single fold.',
    cta1: { text: 'Shop Now', to: '/#categories', style: 'btn--gold' },
    cta2: { text: 'Our Story', to: '/about', style: 'btn--outline' },
  },
  {
    label: 'Womenswear — 2026',
    headlineA: 'Dressed in',
    headlineB: 'silence.',
    cta1: { text: 'View Womenswear', to: '/womenswear', style: 'btn--gold' },
    cta2: { text: 'Jewellery', to: '/jewellery', style: 'btn--outline' },
  },
  {
    label: 'Accessories — The Edit',
    headlineA: 'Every detail',
    headlineB: 'matters.',
    cta1: { text: 'Shop Accessories', to: '/accessories', style: 'btn--gold' },
    cta2: { text: 'View Bags', to: '/bags', style: 'btn--outline' },
  },
  {
    label: 'Menswear — 2026',
    headlineA: 'Crafted for',
    headlineB: 'movement.',
    cta1: { text: 'View Menswear', to: '/menswear', style: 'btn--gold' },
    cta2: { text: 'Shoes', to: '/shoes', style: 'btn--outline' },
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const timer = useRef(null);

  const startTimer = useCallback(() => {
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length);
    }, 4500);
  }, []);

  useEffect(() => {
    startTimer();
    return () => clearInterval(timer.current);
  }, [startTimer]);

  function goTo(n) {
    setCurrent(((n % SLIDES.length) + SLIDES.length) % SLIDES.length);
    startTimer();
  }

  return (
    <section className="hero-slider" id="hero">
      {SLIDES.map((s, i) => (
        <div key={i} className={`slide slide--${i + 1}${i === current ? ' active' : ''}`}>
          <div className="slide__content">
            <span className="slide__label">{s.label}</span>
            <h1 className="slide__headline">
              {s.headlineA}<br /><em>{s.headlineB}</em>
            </h1>
            <div className="slide__cta">
              <Link to={s.cta1.to} className={`btn ${s.cta1.style}`}>{s.cta1.text}</Link>
              <Link to={s.cta2.to} className={`btn ${s.cta2.style}`}>{s.cta2.text}</Link>
            </div>
          </div>
        </div>
      ))}

      <button className="slider-arrow slider-arrow--prev" onClick={() => goTo(current - 1)}>←</button>
      <button className="slider-arrow slider-arrow--next" onClick={() => goTo(current + 1)}>→</button>

      <div className="slider-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`slider-dot${i === current ? ' active' : ''}`}
            aria-label={`Slide ${i + 1}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}
