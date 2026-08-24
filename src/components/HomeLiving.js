import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

function HomeLiving() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/products`);
        const data = await response.json();
        const items = Array.isArray(data?.data) ? data.data.filter((product) => product.category === 'homeLiving') : [];
        setProducts(items);
      } catch (error) {
        console.error('Failed to load home & living products:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <header>
        <h1>Home & Living</h1>
        <p>Eco-friendly home essentials and décor for a sustainable lifestyle.</p>
      </header>

      {loading ? <p>Loading products...</p> : (
        <section className="columns">
          {products.map((product) => (
            <ProductCard key={product._id || product.id} product={{ ...product, id: product._id || product.id, alt: product.title }} />
          ))}
        </section>
      )}
    </>
  );
}

export default HomeLiving;