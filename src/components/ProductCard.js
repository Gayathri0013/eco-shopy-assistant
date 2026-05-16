// src/components/ProductCard.js
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart, orderNow } = useContext(CartContext);

  const handleImageError = (event) => {
    event.target.src = 'https://via.placeholder.com/600x400?text=Image+Unavailable';
  };

  return (
    <div className="card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.alt} onError={handleImageError} loading="lazy" />
      </Link>
      <h2>{product.title}</h2>
      <p>${product.price}</p>
      <div style={styles.buttonRow}>
        <button style={styles.cartBtn} onClick={() => addToCart(product)}>
          Add to Cart
        </button>
        <button style={styles.orderBtn} onClick={() => orderNow(product)}>
          Order Now
        </button>
      </div>
    </div>
  );
}

const styles = {
  buttonRow: {
    display: "flex",
    gap: "10px",
    marginTop: "12px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  cartBtn: {
    padding: "10px 16px",
    borderRadius: "6px",
    border: "none",
    background: "#4CAF50",
    color: "#fff",
    cursor: "pointer",
  },
  orderBtn: {
    padding: "10px 16px",
    borderRadius: "6px",
    border: "none",
    background: "#ff6f61",
    color: "#fff",
    cursor: "pointer",
  },
};

export default ProductCard;
