import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useCart } from '../hooks/useCart';
import { useCartTotal } from '../hooks/useCartTotal';

function CartPage() {
  const { cartItems, removeItem, updateQuantity } = useCart();
  const computedTotal = useCartTotal(cartItems);

  if (cartItems.length === 0) {
    return (
      <section>
        <h2>Your Cart</h2>
        <p>Cart is empty.</p>
        <Link to="/products" className="btn">
          Shop now
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h2>Your Cart</h2>
      <div className="list">
        {cartItems.map((item) => (
          <article key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} className="thumb" />
            <div>
              <h3>{item.title}</h3>
              <p>${item.price.toFixed(2)}</p>
            </div>
            <Input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateQuantity(item.id, e.target.value)}
            />
            <p>${(item.price * item.quantity).toFixed(2)}</p>
            <Button variant="danger" onClick={() => removeItem(item.id)}>
              Remove
            </Button>
          </article>
        ))}
      </div>
      <h3>Total: ${computedTotal.toFixed(2)}</h3>
      <Link to="/checkout" className="btn">
        Proceed to Checkout
      </Link>
    </section>
  );
}

export default CartPage;
