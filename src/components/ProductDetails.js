import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const fallbackImage = 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80';

function ProductDetails() {
  const { id } = useParams();
  const { addToCart, likes, toggleLike, loading } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [loadingProduct, setLoadingProduct] = useState(true);
  const [buttonState, setButtonState] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/products/${id}`);
        const data = await response.json();
        setProduct(data?.data || null);
      } catch (error) {
        console.error('Failed to load product details:', error);
        setProduct(null);
      } finally {
        setLoadingProduct(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loadingProduct) return <h2>Loading product...</h2>;
  if (!product) return <h2>Product Not Found</h2>;

  const isLiked = likes.includes(product._id || product.id);

  const handleImageError = (event) => {
    event.target.src = fallbackImage;
  };

  const handleAddToCart = async () => {
    setButtonState('cart');
    try {
      await addToCart({ ...product, id: product._id || product.id, alt: product.title, image: product.image || fallbackImage });
    } finally {
      window.setTimeout(() => setButtonState(''), 900);
    }
  };

  return (
    <div style={styles.container}>
      <img src={product.image || fallbackImage} alt={product.title} style={styles.image} onError={handleImageError} loading="lazy" />
      <h2>{product.title}</h2>
      <p style={styles.price}>${product.price}</p>
      <p>{product.description}</p>
      <div style={styles.actions}>
        <button type="button" onClick={() => toggleLike(product._id || product.id)} style={styles.like}>
          {isLiked ? "❤️ Liked" : "🤍 Like"}
        </button>
        <button
          type="button"
          onClick={handleAddToCart}
          style={{
            ...styles.cartBtn,
            ...(buttonState === 'cart' ? styles.cartBtnActive : {}),
            ...(loading ? styles.disabledBtn : {}),
          }}
          disabled={loading}
        >
          {buttonState === 'cart' ? 'Added to Cart!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", padding: "20px" },
  image: { maxWidth: "300px", borderRadius: "8px", display: "block", margin: "0 auto 20px" },
  price: { fontWeight: "bold", fontSize: "20px", margin: "10px 0" },
  actions: { display: "flex", gap: "20px", justifyContent: "center", marginTop: "20px", flexWrap: "wrap" },
  like: { fontSize: "18px", background: "none", border: "1px solid #ccc", padding: "10px", borderRadius: "5px", cursor: "pointer" },
  cartBtn: { padding: "10px 20px", background: "#4CAF50", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", transition: "all 0.2s ease", boxShadow: "0 3px 10px rgba(76, 175, 80, 0.25)" },
  cartBtnActive: { transform: "translateY(-1px) scale(1.02)", boxShadow: "0 6px 16px rgba(76, 175, 80, 0.4)", background: "#2e7d32" },
  disabledBtn: { opacity: 0.6, cursor: "not-allowed" }
};

export default ProductDetails;
