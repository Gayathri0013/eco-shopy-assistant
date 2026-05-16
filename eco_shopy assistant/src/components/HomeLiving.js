import React from 'react';
import { products } from '../data/products';
import ProductCard from './ProductCard';

function HomeLiving() {
  return (
    <>
      <header>
        <h1>Home & Living</h1>
        <p>Eco-friendly home essentials and décor for a sustainable lifestyle.</p>
      </header>
      
      <section className="columns">
        {products.homeLiving.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </>
  );
}

export default HomeLiving;