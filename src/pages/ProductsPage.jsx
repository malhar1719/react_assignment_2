import React, { useEffect, useState } from 'react';
import Pagination from '../components/Pagination';
import ProductCard from '../components/ProductCard';
import Grid from '../components/ui/Grid';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import { useDebounce } from '../hooks/useDebounce';
import { useProducts } from '../hooks/useProducts';

function ProductsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 400);

  const { products, categories, totalPages, loading, error, totalResults } = useProducts(
    debouncedSearch,
    category,
    page
  );

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, category]);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p className="error">Error: {error}</p>;
  }

  return (
    <section>
      <h2>Products</h2>

      <div className="filters">
        <Input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
        />

        <Select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Select>
      </div>

      <p>{totalResults} result(s)</p>

      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <Grid>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Grid>
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </section>
  );
}

export default ProductsPage;
