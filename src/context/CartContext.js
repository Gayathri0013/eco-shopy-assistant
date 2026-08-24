import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const { authFetch, token } = useContext(AuthContext);
  const [cartItems, setCartItems] = useState([]);
  const [likes, setLikes] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const normalizeCartItem = useCallback((item) => ({
    id: item._id,
    productId: item.product?._id || item.product,
    title: item.product?.title || item.title,
    image: item.product?.image || item.image,
    price: item.product?.price ?? item.price,
    quantity: item.quantity,
  }), []);

  const normalizeCart = useCallback((items = []) => items.map(normalizeCartItem), [normalizeCartItem]);

  const loadCart = useCallback(async () => {
    if (!token) {
      setCartItems([]);
      return;
    }

    setLoading(true);
    try {
      const response = await authFetch('/cart');
      setCartItems(normalizeCart(response.data?.cartItems || []));
    } catch (error) {
      console.error('Unable to load cart:', error.message);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  }, [token, authFetch, normalizeCart]);

  const loadOrders = useCallback(async () => {
    if (!token) {
      setOrders([]);
      return;
    }

    setLoading(true);
    try {
      const response = await authFetch('/orders');
      setOrders(response.data || []);
    } catch (error) {
      console.error('Unable to load orders:', error.message);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, [token, authFetch]);

  useEffect(() => {
    loadCart();
    loadOrders();
  }, [loadCart, loadOrders]);

  const addToCart = async (product, quantity = 1) => {
    if (!token) {
      alert('Please log in to add items to your cart.');
      return false;
    }

    const normalizedProduct = {
      ...product,
      id: product?.id || product?._id || product?.productId,
      image: product?.image || product?.img || '',
    };

    setLoading(true);
    try {
      const response = await authFetch('/cart', {
        method: 'POST',
        body: JSON.stringify({
          productId: normalizedProduct.id,
          quantity,
          product: normalizedProduct,
        }),
      });
      const cart = normalizeCart(response.data?.cartItems || []);
      setCartItems(cart);
      return cart;
    } catch (error) {
      console.error('Add to cart failed:', error.message);
      alert(error.message || 'Failed to add item to cart.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (id, newQuantity) => {
    if (!token) {
      alert('Please log in to update cart items.');
      return;
    }

    if (newQuantity <= 0) {
      return removeFromCart(id);
    }

    setLoading(true);
    try {
      const response = await authFetch(`/cart/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ quantity: newQuantity }),
      });
      setCartItems(normalizeCart(response.data?.cartItems || []));
    } catch (error) {
      console.error('Update cart failed:', error.message);
      alert(error.message || 'Failed to update cart item.');
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (id) => {
    if (!token) {
      alert('Please log in to update cart items.');
      return;
    }

    setLoading(true);
    try {
      const response = await authFetch(`/cart/${id}`, {
        method: 'DELETE',
      });
      setCartItems(normalizeCart(response.data?.cartItems || []));
    } catch (error) {
      console.error('Remove from cart failed:', error.message);
      alert(error.message || 'Failed to remove cart item.');
    } finally {
      setLoading(false);
    }
  };

  const createOrder = async () => {
    if (!token) {
      alert('Please log in to create an order.');
      return;
    }

    setLoading(true);
    try {
      const response = await authFetch('/orders', {
        method: 'POST',
      });
      const order = response.data;
      setOrders((prev) => [...prev, order]);
      setCartItems([]);
      await loadCart();
      return order;
    } catch (error) {
      console.error('Order creation failed:', error.message);
      alert(error.message || 'Failed to place order.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const orderNow = async (product) => {
    if (!token) {
      alert('Please log in to place an order.');
      return;
    }

    setLoading(true);
    try {
      const cart = await addToCart(product, 1);
      if (!cart) {
        return;
      }
      await createOrder();
      alert('Order placed successfully!');
    } catch (error) {
      console.error('Order now failed:', error.message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Remove an order from order history
  const removeOrder = (index) => {
    setOrders((prev) => prev.filter((_, idx) => idx !== index));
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
        loading,
        addToCart,
        removeFromCart,
        updateQuantity,
        likes,
        toggleLike,
        orders,
        createOrder,
        orderNow,
        removeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
