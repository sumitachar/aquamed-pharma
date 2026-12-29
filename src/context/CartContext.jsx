import { createContext, useContext, useState, useEffect } from "react";

const CartCtx = createContext(null);

export function CartProvider({ children }) {
  // 1. Load data from LocalStorage immediately on initialization
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("animora_cart");
    try {
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Error parsing cart data", e);
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("animora_wishlist");
    try {
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // 2. Sync to LocalStorage whenever the cart state changes
  useEffect(() => {
    localStorage.setItem("animora_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("animora_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  /* ── CART ACTIONS ── */
  const add = (product, qty = 1) =>
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { ...product, qty }];
    });

  const remove = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const update = (id, qty) =>
    qty < 1
      ? remove(id)
      : setCart((prev) =>
          prev.map((i) => (i.id === id ? { ...i, qty } : i))
        );

  const clear = () => setCart([]);

  const total = cart.reduce((sum, i) => sum + (parseFloat(i.price) || 0) * i.qty, 0);
  const count = cart.reduce((sum, i) => sum + i.qty, 0);

  /* ── WISHLIST ACTIONS ── */
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const isExist = prev.find((i) => i.id === product.id);
      return isExist 
        ? prev.filter((i) => i.id !== product.id) 
        : [...prev, product];
    });
  };

  const isInWishlist = (id) => wishlist.some((i) => i.id === id);

  return (
    <CartCtx.Provider
      value={{
        cart, add, remove, update, clear, total, count,
        wishlist, toggleWishlist, isInWishlist,
      }}
    >
      {children}
    </CartCtx.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}