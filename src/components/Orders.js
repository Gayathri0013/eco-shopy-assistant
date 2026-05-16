// components/Orders.js
import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Orders() {
  const { orders } = useContext(CartContext);

  return (
    <>
      <header>
        <h1>Your Orders</h1>
        <p>Track your sustainable purchases and their impact</p>
      </header>
      
      <section className="content">
        {orders.length === 0 ? (
          <div className="empty-msg">
            You haven't placed any orders yet.
          </div>
        ) : (
          <div className="orders-grid">
            {orders.map((order) => (
              <div className="order-card" key={order._id}>
                <img src={order.orderItems?.[0]?.image || order.image} alt={order.title} />
                <div className="order-card-content">
                  <h2>{order.orderItems?.[0]?.title || order.title}</h2>
                  <p>Items: {order.orderItems?.reduce((sum, item) => sum + item.quantity, 0) || order.quantity}</p>
                  <p>Total: ${order.totalPrice?.toFixed(2) || order.price}</p>
                  <p className="order-date">Ordered on: {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Orders;