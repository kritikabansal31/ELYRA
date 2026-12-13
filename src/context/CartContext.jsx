// CartContext — React version of the original cart logic.
// Uses the SAME localStorage key ("elyra_cart") as the old site,
// so a cart saved earlier still works.

import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const CartContext = createContext(null);

function readCart() {
  try {
    return JSON.parse(localStorage.getItem('elyra_cart')) || [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readCart);

  // Keep localStorage in sync whenever the cart changes
  useEffect(() => {
    localStorage.setItem('elyra_cart', JSON.stringify(cart));
  }, [cart]);

  const addItem = useCallback((item) => {
    setCart((prev) => {
      const found = prev.find((x) => x.id === item.id);
      if (found) {
        return prev.map((x) =>
          x.id === item.id ? { ...x, qty: x.qty + 1 } : x
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  }, []);

  const changeQty = useCallback((id, delta) => {
    setCart((prev) => {
      const next = [];
      for (const x of prev) {
        if (x.id !== id) { next.push(x); continue; }
        const q = x.qty + delta;
        if (q > 0) next.push({ ...x, qty: q });
        // qty 0 → item removed (same as original site)
      }
      return next;
    });
  }, []);

  const removeItem = useCallback((id) => {
    setCart((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    localStorage.removeItem('elyra_cart');
  }, []);

  const count = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <CartContext.Provider
      value={{ cart, addItem, changeQty, removeItem, clearCart, count, subtotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
