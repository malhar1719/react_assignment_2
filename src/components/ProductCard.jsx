import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import Button from './ui/Button';

function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <article className="card">
      <img src={product.image} alt={product.title} className="product-image" />
      <h3>{product.title}</h3>
      <p className="price">${product.price.toFixed(2)}</p>
      <p className="clamp">{product.description}</p>
      <div className="row">
        <Link to={`/products/${product.id}`} className="btn btn-secondary">
          Details
        </Link>
        <Button onClick={() => addItem(product)}>
          Add to cart
        </Button>
      </div>
    </article>
  );
}

export default ProductCard;
