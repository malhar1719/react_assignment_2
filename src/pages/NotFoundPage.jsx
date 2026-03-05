import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section>
      <h2>404 - Page not found</h2>
      <Link to="/" className="btn">
        Go Home
      </Link>
    </section>
  );
}

export default NotFoundPage;
