import React, { createContext, useEffect, useMemo, useState } from 'react';
import { readLocalStorage, writeLocalStorage } from '../utils/localStorage';
import { useToast } from '../hooks/useToast';

const CART_KEY = 'assignment2_cart';

export const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => readLocalStorage(CART_KEY, []));
  const { showToast } = useToast();

  useEffect(() => {
    writeLocalStorage(CART_KEY, cartItems);
  }, [cartItems]);

  const addItem = (product) => {
    const existing = cartItems.find((item) => item.id === product.id);

    if (existing) {
      setCartItems((prev) =>
        prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      );
      showToast(`${product.title} quantity increased`);
      return;
    }

    setCartItems((prev) => [...prev, { ...product, quantity: 1 }]);
    showToast(`${product.title} added to cart`);
  };

  const removeItem = (id) => {
    const item = cartItems.find((cartItem) => cartItem.id === id);

    if (!item) {
      return;
    }

    setCartItems((prev) => prev.filter((cartItem) => cartItem.id !== id));
    showToast(`${item.title} removed from cart`, 'info');
  };

  const updateQuantity = (id, quantity) => {
    const nextQuantity = Number(quantity);

    if (!Number.isFinite(nextQuantity)) {
      return;
    }

    const item = cartItems.find((cartItem) => cartItem.id === id);

    if (!item) {
      return;
    }

    if (nextQuantity <= 0) {
      removeItem(id);
      return;
    }

    if (item.quantity === nextQuantity) {
      return;
    }

    setCartItems((prev) =>
      prev.map((cartItem) => (cartItem.id === id ? { ...cartItem, quantity: nextQuantity } : cartItem))
    );
    showToast(`${item.title} quantity updated`, 'info');
  };

  const clearCart = () => {
    if (cartItems.length === 0) {
      return;
    }

    setCartItems([]);
    showToast('Cart cleared', 'info');
  };

  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const value = useMemo(
    () => ({ cartItems, addItem, removeItem, updateQuantity, clearCart, totalPrice }),
    [cartItems, totalPrice]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
