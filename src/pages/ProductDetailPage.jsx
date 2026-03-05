import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Button from '../components/ui/Button';
import { getProductById } from '../api/productsApi';
import { useCart } from '../hooks/useCart';

function ProductDetailPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function fetchProduct() {
      try {
        setLoading(true);
        setError('');
        const response = await getProductById(id);
        if (isMounted) {
          setProduct(response.data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err?.message || 'Failed to fetch product');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return <p>Loading product details...</p>;
  }

  if (error) {
    return <p className="error">Error: {error}</p>;
  }

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <section className="detail">
      <img src={product.image} alt={product.title} className="detail-image" />
      <div>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <p>Category: {product.category}</p>
        <div className="row">
          <Button onClick={() => addItem(product)}>
            Add to cart
          </Button>
          <Link to="/products" className="btn btn-secondary">
            Back
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailPage;
