// Wishlist — saved favourite products (localStorage
// "elyra_wishlist"). Each card can be moved to the cart or
// removed. Reuses the existing CartContext.addItem, so the
// working Add to Cart implementation is untouched.

import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast, useScrollAnimate } from '../components/PageEffects.jsx';
import { fmt } from '../utils/format.js';

export default function Wishlist() {
  const { wishlist, removeWish, clearWishlist } = useWishlist();
  const { addItem } = useCart();
  const toast = useToast();
  useScrollAnimate([wishlist]);

  function moveToCart(item) {
    addItem({ id: item.id, name: item.name, price: item.price, img: item.img });
    removeWish(item.id);
    toast('Moved to cart — ' + item.name);
  }

  if (wishlist.length === 0) {
    return (
      <main className="page-main">
        <div className="wish-empty">
          <div className="wish-empty__icon">♡</div>
          <h1 className="wish-empty__title">Your wishlist is empty.</h1>
          <p className="wish-empty__sub">
            Tap the heart on any product to save it here for later.
          </p>
          <Link to="/womenswear" className="btn-shop">Start Browsing</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-main">
      <section className="shop-hero">
        <span className="shop-hero__label">Saved for later</span>
        <h1 className="shop-hero__title">Wishlist</h1>
        <p className="shop-hero__count">{wishlist.length} saved piece{wishlist.length > 1 ? 's' : ''}</p>
      </section>

      <section className="shop-grid-section scroll-animate">
        <div className="shop-grid">
          {wishlist.map((item) => (
            <article key={item.id} className="shop-card">
              <div className="shop-card__img-wrap">
                <img src={item.img} alt={item.name} loading="lazy" />
                <button
                  className="shop-card__wish shop-card__wish--active"
                  aria-label="Remove from wishlist"
                  onClick={() => { removeWish(item.id); toast('Removed from wishlist'); }}
                >
                  ♥
                </button>
              </div>
              <div className="shop-card__body">
                <p className="shop-card__name">{item.name}</p>
                <p className="shop-card__price">{fmt(item.price)}</p>
                <button className="shop-card__btn" onClick={() => moveToCart(item)}>
                  Move to Cart
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="wish-actions">
          <button
            className="btn btn--outline"
            onClick={() => { clearWishlist(); toast('Wishlist cleared'); }}
          >
            Clear Wishlist
          </button>
          <Link to="/cart" className="btn btn--gold">View Cart</Link>
        </div>
      </section>
    </main>
  );
}
