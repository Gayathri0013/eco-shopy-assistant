import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cartItems, updateQuantity, removeFromCart, createOrder, loading } = useContext(CartContext);

  if (cartItems.length === 0) {
    return (
      <div style={styles.empty}>
        <h1>Your Cart</h1>
        <p>Your cart is empty. Start shopping!</p>
      </div>
    );
  }

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={styles.container}>
      <h1>Your Cart</h1>
      {cartItems.map((item, index) => (
        <div key={index} style={styles.item}>
          <img src={item.image} alt={item.title} style={styles.image} />
          <div style={{ flex: 1 }}>
            <h3>{item.title}</h3>
            <p>${item.price}</p>
            <p>Quantity: {item.quantity}</p>
            <div style={styles.actions}>
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        </div>
      ))}

      <h2 style={styles.total}>Total: ${total.toFixed(2)}</h2>
      <button style={styles.checkoutBtn} onClick={createOrder} disabled={loading}>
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
    padding: "20px"
  },
  empty: {
    textAlign: "center",
    padding: "50px"
  },
  item: {
    display: "flex",
    alignItems: "center",
    marginBottom: "20px",
    background: "#fff",
    color: "#222",
    padding: "10px 20px",
    borderRadius: "10px",
    width: "400px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },
  image: {
    width: "100px",
    height: "100px",
    objectFit: "cover",
    marginRight: "20px",
    borderRadius: "8px"
  },
  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "10px"
  },
  total: {
    marginTop: "20px",
    fontSize: "1.5rem",
    color: "#388e3c"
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
  }
};

export default Cart;
