// src/components/ProductDetails.js
import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart, likes, toggleLike } = useContext(CartContext);

  const allProducts = Object.values(products).flat();
  const product = allProducts.find((p) => p.id === id);

  if (!product) return <h2>Product Not Found</h2>;

  const isLiked = likes.includes(product.id);

  const handleImageError = (event) => {
    event.target.src = 'https://via.placeholder.com/600x400?text=Image+Unavailable';
  };

  return (
    <div style={styles.container}>
      <img src={product.image} alt={product.title} style={styles.image} onError={handleImageError} loading="lazy" />
      <h2>{product.title}</h2>
      <p style={styles.price}>${product.price}</p>
      <p>{product.description}</p>
      <div style={styles.actions}>
        <button onClick={() => toggleLike(product.id)} style={styles.like}>
          {isLiked ? "❤️ Liked" : "🤍 Like"}
        </button>
        <button onClick={() => addToCart(product)} style={styles.cartBtn}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", padding: "20px" },
  image: { maxWidth: "300px", borderRadius: "8px" },
  price: { fontWeight: "bold", fontSize: "20px", margin: "10px 0" },
  actions: { display: "flex", gap: "20px", justifyContent: "center", marginTop: "20px" },
  like: { fontSize: "18px", background: "none", border: "1px solid #ccc", padding: "10px", borderRadius: "5px", cursor: "pointer" },
  cartBtn: { padding: "10px 20px", background: "#4CAF50", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }
};

export default ProductDetails;
