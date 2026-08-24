import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const fallbackImage = 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80';

function ProductCard({ product }) {
  const { addToCart, orderNow, loading } = useContext(CartContext);
  const [buttonState, setButtonState] = useState('');

  const normalizedProduct = {
    ...product,
    id: product?.id || product?._id,
    image: product?.image || fallbackImage,
    alt: product?.alt || product?.title,
  };

  const handleImageError = (event) => {
    event.target.src = fallbackImage;
  };

  const runAction = async (action) => {
    setButtonState(action);
    try {
      if (action === 'cart') {
        await addToCart(normalizedProduct);
      } else {
        await orderNow(normalizedProduct);
      }
    } finally {
      window.setTimeout(() => setButtonState(''), 900);
    }
  };

  return (
    <div className="card">
      <Link to={`/product/${normalizedProduct.id}`}>
        <img src={normalizedProduct.image} alt={normalizedProduct.alt} onError={handleImageError} loading="lazy" />
      </Link>
      <h2>{normalizedProduct.title}</h2>
      <p>${normalizedProduct.price}</p>
      <div style={styles.buttonRow}>
        <button
          type="button"
          disabled={loading}
          style={{
            ...styles.cartBtn,
            ...(buttonState === 'cart' ? styles.cartBtnActive : {}),
            ...(loading ? styles.disabledBtn : {}),
          }}
          onClick={() => runAction('cart')}
        >
          {buttonState === 'cart' ? 'Added!' : 'Add to Cart'}
        </button>
        <button
          type="button"
          disabled={loading}
          style={{
            ...styles.orderBtn,
            ...(buttonState === 'order' ? styles.orderBtnActive : {}),
            ...(loading ? styles.disabledBtn : {}),
          }}
          onClick={() => runAction('order')}
        >
          {buttonState === 'order' ? 'Ordered!' : 'Order Now'}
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
    transition: "all 0.2s ease",
    boxShadow: "0 3px 10px rgba(76, 175, 80, 0.25)",
  },
  cartBtnActive: {
    transform: "translateY(-1px) scale(1.02)",
    boxShadow: "0 6px 16px rgba(76, 175, 80, 0.4)",
    background: "#2e7d32",
  },
  orderBtn: {
    padding: "10px 16px",
    borderRadius: "6px",
    border: "none",
    background: "#ff6f61",
    color: "#fff",
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: "0 3px 10px rgba(255, 111, 97, 0.25)",
  },
  orderBtnActive: {
    transform: "translateY(-1px) scale(1.02)",
    boxShadow: "0 6px 16px rgba(255, 111, 97, 0.4)",
    background: "#e53935",
  },
  disabledBtn: {
    opacity: 0.6,
    cursor: "not-allowed",
  },
};

export default ProductCard;
