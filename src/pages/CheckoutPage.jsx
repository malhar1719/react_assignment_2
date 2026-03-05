import React, { useState } from 'react';
import * as yup from 'yup';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import { useCart } from '../hooks/useCart';

const checkoutSchema = yup.object({
  fullName: yup.string().required('Full name is required').min(3, 'Minimum 3 characters'),
  email: yup.string().required('Email is required').email('Enter a valid email'),
  address: yup.string().required('Address is required').min(10, 'Minimum 10 characters'),
});

function CheckoutPage() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const [values, setValues] = useState({ fullName: '', email: '', address: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    try {
      await checkoutSchema.validate(values, { abortEarly: false });
      setErrors({});

      if (cartItems.length === 0) {
        setMessage('Cart is empty. Add products before checkout.');
        return;
      }

      clearCart();
      setValues({ fullName: '', email: '', address: '' });
      setMessage('Order placed successfully.');
    } catch (validationError) {
      const nextErrors = {};
      validationError.inner.forEach((item) => {
        nextErrors[item.path] = item.message;
      });
      setErrors(nextErrors);
    }
  };

  return (
    <section>
      <h2>Checkout</h2>
      <p>Order total: ${totalPrice.toFixed(2)}</p>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="fullName">Full Name</label>
        <Input
          id="fullName"
          name="fullName"
          value={values.fullName}
          onChange={handleChange}
          placeholder="Enter full name"
        />
        {errors.fullName ? <small className="error">{errors.fullName}</small> : null}

        <label htmlFor="email">Email</label>
        <Input
          id="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          placeholder="Enter email"
        />
        {errors.email ? <small className="error">{errors.email}</small> : null}

        <label htmlFor="address">Address</label>
        <Textarea
          id="address"
          name="address"
          value={values.address}
          onChange={handleChange}
          rows="4"
          placeholder="Enter shipping address"
        />
        {errors.address ? <small className="error">{errors.address}</small> : null}

        <Button type="submit">
          Place Order
        </Button>
      </form>

      {message ? <p>{message}</p> : null}
    </section>
  );
}

export default CheckoutPage;
