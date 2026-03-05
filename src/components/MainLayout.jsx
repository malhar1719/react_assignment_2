import React from 'react';
import { Link, Outlet } from 'react-router-dom';

function MainLayout() {
  return (
    <>
      <header className="header">
        <h1>Product Explorer</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/checkout">Checkout</Link>
        </nav>
      </header>

      <main className="container">
        <Outlet />
      </main>
    </>
  );
}

export default MainLayout;
