// src/components/ProductCard.js
import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.alt} />
      </Link>
      <h2>{product.title}</h2>
      <p>${product.price}</p>
    </div>
  );
}

export default ProductCard;
