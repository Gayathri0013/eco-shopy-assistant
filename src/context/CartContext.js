import React, { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [likes, setLikes] = useState([]);

  // ✅ Add to Cart
  const addToCart = (product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);

      if (existingItem) {
        // increase quantity if item already in cart
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // add new item with quantity = 1
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  // ✅ Remove from Cart
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // ✅ Update quantity (+ / -)
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(id);
    } else {
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  // ✅ Toggle Like
  const toggleLike = (id) => {
    setLikes((prev) =>
      prev.includes(id)
        ? prev.filter((likeId) => likeId !== id)
        : [...prev, id]
    );
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        likes,
        toggleLike,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
