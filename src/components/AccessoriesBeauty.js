import React from 'react';
import { products } from '../data/products';
import ProductCard from './ProductCard';

function AccessoriesBeauty() {
  return (
    <>
      <header>
        <h1>Accessories & Beauty</h1>
        <p>Natural skincare, eco-accessories, and beauty products kind to the planet.</p>
      </header>
      
      <section className="columns">
        {products.accessories.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </>
  );
}

export default AccessoriesBeauty;