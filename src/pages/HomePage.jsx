import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <section>
      <h2>Welcome</h2>
      <p>Browse products, filter by category, search quickly, and manage your cart.</p>
      <Link to="/products" className="btn">
        Explore Products
      </Link>
    </section>
  );
}

export default HomePage;
