import { useMemo } from 'react';

export function useCartTotal(cartItems) {
  return useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );
}
