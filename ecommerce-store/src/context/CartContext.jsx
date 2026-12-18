import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shopease-cart')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('shopease-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems((current) => {
      const found = current.find((item) => item.id === product.id);
      if (found) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const increase = (id) =>
    setCartItems((current) =>
      current.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
    );

  const decrease = (id) =>
    setCartItems((current) =>
      current
        .map((item) => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
        .filter((item) => item.quantity > 0)
    );

  const removeFromCart = (id) =>
    setCartItems((current) => current.filter((item) => item.id !== id));

  const clearCart = () => setCartItems([]);

  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const grandTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const value = useMemo(() => ({
    cartItems, addToCart, increase, decrease, removeFromCart, clearCart, itemCount, grandTotal
  }), [cartItems, itemCount, grandTotal]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}