import React from 'react';
import { products } from '../data/products';
import ProductCard from './ProductCard';

function Clothes() {
  return (
    <>
      <header>
        <h1>Clothes</h1>
        <p>Sustainable fashion made with organic fabrics and ethical production.</p>
      </header>
      
      <section className="columns">
        {products.clothes.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </>
  );
}

export default Clothes;