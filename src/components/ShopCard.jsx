// ShopCard — the product card used across the whole site.
// Uses the original .shop-card classes from style.css, with a
// few small extras (material line, tag, rating, old price) that
// the original pages showed on their data-driven grids.
// The heart button now saves/removes the product from the
// wishlist (localStorage "elyra_wishlist"). Add to Cart logic
// is unchanged — it uses the same CartContext as before.

import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from './PageEffects.jsx';
import { fmt, stars } from '../utils/format.js';

const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85';

export default function ShopCard({ item }) {
  const { addItem } = useCart();
  const { has, toggleWish } = useWishlist();
  const toast = useToast();

  const saved = has(item.id);

  function add() {
    addItem({ id: item.id, name: item.name, price: item.price, img: item.img });
    toast('Added to cart — ' + item.name);
  }

  function wish() {
    toggleWish({ id: item.id, name: item.name, price: item.price, img: item.img });
    toast(saved ? 'Removed from wishlist' : 'Saved to wishlist — ' + item.name);
  }

  function handleImgError(e) {
    if (e.target.src !== FALLBACK_IMG) {
      e.target.src = FALLBACK_IMG;
    }
  }

  const altText = item.material
    ? `${item.name} — ${item.material}`
    : item.name;

  return (
    <article className="shop-card">
      <div className="shop-card__img-wrap">
        <img
          src={item.img}
          alt={altText}
          loading="lazy"
          onError={handleImgError}
        />
        {item.tag && (
          <span className={'shop-card__tag' + (item.tag === 'Sale' ? ' shop-card__tag--sale' : '')}>
            {item.tag}
          </span>
        )}
        <button
          className={'shop-card__wish' + (saved ? ' shop-card__wish--active' : '')}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={wish}
        >
          {saved ? '♥' : '♡'}
        </button>
      </div>
      <div className="shop-card__body">
        <p className="shop-card__name">{item.name}</p>
        {item.rating != null && <p className="shop-card__rating">{stars(item.rating)}</p>}
        <p className="shop-card__price">
          {fmt(item.price)}
          {item.old > 0 && <span className="shop-card__old"> {fmt(item.old)}</span>}
        </p>
        {item.material && <p className="shop-card__material">{item.material}</p>}
        <button className="shop-card__btn" onClick={add}>Add to Cart</button>
      </div>
    </article>
  );
}
