// components/Orders.js
import React from 'react';

function Orders() {
  return (
    <>
      <header>
        <h1>Your Orders</h1>
        <p>Track your sustainable purchases and their impact</p>
      </header>
      
      <section className="content">
        <div className="empty-msg">
          You haven't placed any orders yet.
        </div>
      </section>
    </>
  );
}

export default Orders;