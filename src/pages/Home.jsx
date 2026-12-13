// Home — the full original homepage: hero slider, categories,
// The Edit, campaign, New In, the Journal, and the eight
// category grids, exactly as index.html had them.

import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider.jsx';
import ShopCard from '../components/ShopCard.jsx';
import { useScrollAnimate, useToast } from '../components/PageEffects.jsx';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { fmt } from '../utils/format.js';
import {
  womenswear, menswearHome, kidswearHome, bagsHome, sunglassesHome,
  makeupHome, jewellery, accessories, newIn, editItems,
} from '../data/products.js';

const CATEGORY_CARDS = [
  { name: 'Womenswear', to: '/womenswear', cls: 'cat-card--wide',   img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900&q=90&auto=format&fit=crop&crop=top' },
  { name: 'Menswear',   to: '/menswear',   cls: 'cat-card--tall',   img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=700&q=90&auto=format&fit=crop&crop=top' },
  { name: 'Kidswear',   to: '/kidswear',   cls: 'cat-card--tall',   img: 'https://images.pexels.com/photos/5693889/pexels-photo-5693889.jpeg?auto=compress&cs=tinysrgb&w=700' },
  { name: 'Shoes',      to: '/shoes',      cls: 'cat-card--narrow', img: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=90&auto=format&fit=crop&crop=center' },
  { name: 'Bags',       to: '/bags',       cls: 'cat-card--mid',    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=90&auto=format&fit=crop&crop=center' },
  { name: 'Sunglasses', to: '/sunglasses', cls: 'cat-card--narrow', img: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&q=90&auto=format&fit=crop&crop=center' },
  { name: 'Makeup',     to: '/makeup',     cls: 'cat-card--mid',    img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700&q=90&auto=format&fit=crop&crop=center' },
  { name: 'Jewellery',  to: '/jewellery',  cls: 'cat-card--tall',   img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=700&q=90&auto=format&fit=crop&crop=center' },
];

const JOURNAL = [
  'A garment should move before it is seen. The drape is the first language.',
  'Light is a material. We cut around it, not through it.',
  'Finish is not decoration. It is the point at which craft becomes invisible.',
  'We make one thing at a time, and we make it until it is right.',
];

function Grid({ title, items, dark, id, moreTo, moreLabel }) {
  return (
    <section
      className="shop-grid-section scroll-animate"
      id={id}
      style={dark ? { background: 'var(--dark)' } : undefined}
    >
      <h2 className="shop-grid-section__title">{title}</h2>
      <div className="shop-grid">
        {items.map((item) => (
          <ShopCard key={item.id} item={item} />
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: 28 }}>
        <Link to={moreTo} className="btn btn--outline">{moreLabel}</Link>
      </div>
    </section>
  );
}

function NewInCard({ item }) {
  const { addItem } = useCart();
  const { has, toggleWish } = useWishlist();
  const toast = useToast();
  const saved = has(item.id);
  return (
    <article className="new-card">
      <div className="new-card__img-wrap">
        <img src={item.img} alt={item.name} loading="lazy" />
        <span className="new-card__tag">{item.tag}</span>
        <button
          className={'new-card__wish' + (saved ? ' new-card__wish--active' : '')}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={() => {
            toggleWish({ id: item.id, name: item.name, price: item.price, img: item.img });
            toast(saved ? 'Removed from wishlist' : 'Saved to wishlist — ' + item.name);
          }}
        >
          {saved ? '♥' : '♡'}
        </button>
      </div>
      <h3 className="new-card__name">{item.name}</h3>
      <p className="new-card__price">{fmt(item.price)}</p>
      <button
        className="btn btn--cart btn--cart-sm"
        onClick={() => {
          addItem({ id: item.id, name: item.name, price: item.price, img: item.img });
          toast('Added to cart — ' + item.name);
        }}
      >
        Add to Cart
      </button>
    </article>
  );
}

function EditCard({ item }) {
  const { addItem } = useCart();
  const { has, toggleWish } = useWishlist();
  const toast = useToast();
  const saved = has(item.id);
  return (
    <article className="product-card">
      <div className="product-card__img-wrap">
        <img src={item.img} alt={item.name} className="product-card__img" loading="lazy" />
        <button
          className={'product-card__wish' + (saved ? ' product-card__wish--active' : '')}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          style={saved ? { color: '#e05555' } : undefined}
          onClick={() => {
            toggleWish({ id: item.id, name: item.name, price: item.price, img: item.img });
            toast(saved ? 'Removed from wishlist' : 'Saved to wishlist — ' + item.name);
          }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
      <h3 className="product-card__name">{item.name}</h3>
      <hr className="product-card__rule" />
      <p className="product-card__meta">
        <span className="product-card__price">{fmt(item.price)}</span>
        <span className="product-card__material">{item.material}</span>
      </p>
      <button
        className="btn btn--cart"
        onClick={() => {
          addItem({ id: item.id, name: item.name, price: item.price, img: item.img });
          toast('Added to cart — ' + item.name);
        }}
      >
        Add to Cart
      </button>
    </article>
  );
}

export default function Home() {
  useScrollAnimate();

  return (
    <main className="page-main" style={{ display: 'block' }}>
      <HeroSlider />

      {/* CATEGORIES */}
      <section id="categories" className="categories scroll-animate">
        {CATEGORY_CARDS.map((c) => (
          <article key={c.name} className={'cat-card ' + c.cls}>
            <div className="cat-card__img-wrap">
              <img src={c.img} alt={c.name} className="cat-card__img" loading="lazy" />
            </div>
            <Link to={c.to} className="cat-card__label">
              <span className="cat-card__name">{c.name}</span>
              <span className="cat-card__line"></span>
            </Link>
          </article>
        ))}
      </section>

      {/* THE EDIT */}
      <section className="edit scroll-animate" id="edit">
        <div className="edit__header">
          <h2 className="edit__title">The Edit</h2>
          <Link to="/womenswear" className="edit__view-all">View all pieces</Link>
        </div>
        <div className="edit__grid">
          {editItems.map((item) => <EditCard key={item.id} item={item} />)}
        </div>
      </section>

      {/* CAMPAIGN */}
      <section className="campaign" id="campaign">
        <div className="campaign__sheen"></div>
        <h2 className="campaign__word">MOVEMENT</h2>
      </section>

      {/* NEW IN */}
      <section className="new-in scroll-animate" id="new-in">
        <div className="new-in__header">
          <h2 className="new-in__title">New In</h2>
          <a href="#new-in" className="new-in__link">See all new arrivals</a>
        </div>
        <div className="new-in__grid">
          {newIn.map((item) => <NewInCard key={item.id} item={item} />)}
        </div>
      </section>

      {/* JOURNAL */}
      <section className="manifesto scroll-animate" id="journal">
        <div className="manifesto__heading">
          <h2 className="manifesto__title">The Journal</h2>
        </div>
        <ol className="manifesto__list">
          {JOURNAL.map((text, i) => (
            <li key={i} className="manifesto__item">
              <span className="manifesto__num">0{i + 1}</span>
              <p className="manifesto__text">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CATEGORY GRIDS */}
      <Grid title="Womenswear — New Arrivals" id="womenswear" items={womenswear} moreTo="/womenswear" moreLabel="View Womenswear" />
      <Grid title="Menswear — New Arrivals" id="menswear" items={menswearHome} dark moreTo="/menswear" moreLabel="View Menswear" />
      <Grid title="Kidswear — Little Ones" id="kidswear" items={kidswearHome} moreTo="/kidswear" moreLabel="View Kidswear" />
      <Grid title="Bags — Carry with Intent" id="bags" items={bagsHome} dark moreTo="/bags" moreLabel="View Bags" />
      <Grid title="Sunglasses — Frame the World" id="sunglasses" items={sunglassesHome} moreTo="/sunglasses" moreLabel="View Sunglasses" />
      <Grid title="Makeup — Your Ritual" id="makeup" items={makeupHome} dark moreTo="/makeup" moreLabel="View Makeup" />
      <Grid title="Jewellery — Wear the Moment" id="jewellery" items={jewellery} moreTo="/jewellery" moreLabel="View Jewellery" />
      <Grid title="Accessories — The Finishing Touch" id="accessories" items={accessories} dark moreTo="/accessories" moreLabel="View Accessories" />
    </main>
  );
}
