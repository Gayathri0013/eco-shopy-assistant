import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const fallbackImage = 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80';

function Cart() {
  const { cartItems, updateQuantity, removeFromCart, createOrder, loading } = useContext(CartContext);

  const handleImageError = (event) => {
    event.target.src = fallbackImage;
  };

  if (cartItems.length === 0) {
    return (
      <div style={styles.empty}>
        <h1>Your Cart</h1>
        <p>Your cart is empty. Start shopping!</p>
      </div>
    );
  }

  const total = cartItems.reduce((sum, item) => sum + (Number(item.price) || 0) * Number(item.quantity || 0), 0);

  return (
    <div style={styles.container}>
      <h1>Your Cart</h1>
      {cartItems.map((item) => (
        <div key={item.id || item.productId || item._id} style={styles.item}>
          <img
            src={item.image || fallbackImage}
            alt={item.title}
            style={styles.image}
            onError={handleImageError}
          />
          <div style={{ flex: 1 }}>
            <h3>{item.title}</h3>
            <p>${Number(item.price || 0).toFixed(2)}</p>
            <p>Quantity: {item.quantity}</p>
            <div style={styles.actions}>
              <button type="button" onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}>-</button>
              <button type="button" onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}>+</button>
              <button type="button" onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        </div>
      ))}

      <h2 style={styles.total}>Total: ${total.toFixed(2)}</h2>
      <button type="button" style={styles.checkoutBtn} onClick={createOrder} disabled={loading}>
        {loading ? 'Placing Order…' : 'Place Order'}
      </button>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "20px",
    color: "#fff",
  },
  empty: {
    textAlign: "center",
    padding: "50px",
    color: "#fff",
  },
  item: {
    display: "flex",
    alignItems: "center",
    marginBottom: "20px",
    background: "rgba(255, 255, 255, 0.96)",
    color: "#222",
    padding: "10px 20px",
    borderRadius: "10px",
    width: "420px",
    maxWidth: "90vw",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100px",
    height: "100px",
    objectFit: "cover",
    marginRight: "20px",
    borderRadius: "8px",
    display: "block",
    background: "#e7f3ea",
  },
  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
    flexWrap: "wrap",
  },
  total: {
    marginTop: "20px",
    fontSize: "1.5rem",
    color: "#dfffe9",
  },
  checkoutBtn: {
    marginTop: "20px",
    padding: "12px 22px",
    borderRadius: "8px",
    background: "#00897b",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    fontSize: "1rem",
    transition: "all 0.2s ease",
    boxShadow: "0 4px 10px rgba(0, 137, 123, 0.35)",
  }
};

export default Cart;
