// WishlistContext — shared wishlist state, saved to
// localStorage under "elyra_wishlist" so it survives refresh.
// Works alongside the existing cart (elyra_cart), never touching it.

import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const WishlistContext = createContext(null);

function readWishlist() {
  try {
    return JSON.parse(localStorage.getItem('elyra_wishlist')) || [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(readWishlist);

  useEffect(() => {
    localStorage.setItem('elyra_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const has = useCallback(
    (id) => wishlist.some((x) => x.id === id),
    [wishlist]
  );

  // Add if missing, remove if already saved
  const toggleWish = useCallback((item) => {
    setWishlist((prev) =>
      prev.some((x) => x.id === item.id)
        ? prev.filter((x) => x.id !== item.id)
        : [...prev, { id: item.id, name: item.name, price: item.price, img: item.img }]
    );
  }, []);

  const addWish = useCallback((item) => {
    setWishlist((prev) =>
      prev.some((x) => x.id === item.id)
        ? prev
        : [...prev, { id: item.id, name: item.name, price: item.price, img: item.img }]
    );
  }, []);

  const removeWish = useCallback((id) => {
    setWishlist((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const clearWishlist = useCallback(() => setWishlist([]), []);

  return (
    <WishlistContext.Provider
      value={{ wishlist, has, toggleWish, addWish, removeWish, clearWishlist, count: wishlist.length }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
