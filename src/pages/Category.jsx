// Category — one shared page for every product category.
// Shows the original hero (label / title / piece count),
// the original filter buttons (where the old page had them)
// and the product grid with working Add to Cart.

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/categories.js';
import ShopCard from '../components/ShopCard.jsx';
import { useScrollAnimate } from '../components/PageEffects.jsx';

export default function Category({ routeKey }) {
  const key = routeKey;
  const cat = categories[key];
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    setFilter('all');
  }, [key]);

  useScrollAnimate([filter]);

  if (!cat) return null;

  const shown = cat.filters
    ? cat.items.filter((i) => filter === 'all' || i.cat === filter)
    : cat.items;

  return (
    <main className="page-main">
      <section className="shop-hero">
        <Link to="/" className="shop-hero__back">← Back to Home</Link>
        <span className="shop-hero__label">{cat.label}</span>
        <h1 className="shop-hero__title">{cat.title}</h1>
        <p className="shop-hero__count">{cat.count}</p>
      </section>

      {cat.filters && (
        <div className="shop-filters">
          {cat.filters.map((f) => (
            <button
              key={f.key}
              className={'filter-btn' + (filter === f.key ? ' active' : '')}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <section className="shop-grid-section scroll-animate">
        <div className="shop-grid">
          {shown.map((item) => (
            <ShopCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
