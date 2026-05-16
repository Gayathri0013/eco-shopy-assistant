// Account page
import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

function Account() {
  const { user, logout: authLogout } = useContext(AuthContext);
  const { orders } = useContext(CartContext);
  const [profile, setProfile] = useState({
    name: user?.name || 'Eco Shopper',
    email: user?.email || 'ecoshop@example.com',
    preferences: 'Plastic-free, local, low-waste products',
  });
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');

  const handleProfileChange = (event) => {
    const { id, value } = event.target;
    setProfile((prev) => ({ ...prev, [id]: value }));
  };

  const handleUpdateProfile = (event) => {
    event.preventDefault();
    setAnswer('Your profile has been updated successfully. Thank you for choosing eco-friendly shopping!');
  };

  const handleHelpSubmit = (event) => {
    event.preventDefault();
    const request = query.trim().toLowerCase();

    if (!request) {
      setAnswer('Type a question about the website, your orders, cart, or profile to get help.');
      return;
    }

    if (request.includes('order')) {
      setAnswer('The Orders section stores the items you ordered with the Order Now button. You can view each item and its date here.');
    } else if (request.includes('cart')) {
      setAnswer('Add items to your cart from product pages or category cards, then go to the Cart page to update quantity or remove items.');
    } else if (request.includes('profile') || request.includes('account')) {
      setAnswer('Update your profile information and sustainability preferences from this account page at any time.');
    } else if (request.includes('help') || request.includes('support')) {
      setAnswer('This help center answers questions about site usage, orders, account settings, and the eco-friendly shopping experience.');
    } else {
      setAnswer('Eco Shopy helps you browse sustainable products, add them to your cart, place orders, and manage your profile in one easy experience.');
    }
  };

  return (
    <>
      <header>
        <h1>Your Account</h1>
        <p>Manage your profile details, review completed orders, and ask questions in Help Center.</p>
      </header>

      <section className="content account-top-bar">
        <div className="account-card">
          <h3>Welcome back, {user?.name || profile.name}</h3>
          <p className="account-card-text">Your account email:</p>
          <p className="account-card-badge">{user?.email || profile.email}</p>
          <p className="account-card-meta">Sustainability preference: {profile.preferences}</p>
          <button type="button" onClick={authLogout}>Logout</button>
        </div>
        <div className="account-card account-card-highlight">
          <h3>{orders.length}</h3>
          <p className="account-card-text">Total orders placed</p>
          <p className="account-card-meta">Track your sustainable shopping history here.</p>
        </div>
      </section>

      <section className="content account-grid">
        <div className="section-card">
          <h2>Profile Details</h2>
          <form onSubmit={handleUpdateProfile} className="profile-form">
            <label htmlFor="name">Full Name</label>
            <input id="name" type="text" value={profile.name} onChange={handleProfileChange} />

            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={profile.email} onChange={handleProfileChange} />

            <label htmlFor="preferences">Sustainability Preferences</label>
            <input id="preferences" type="text" value={profile.preferences} onChange={handleProfileChange} />

            <button type="submit">Update Profile</button>
          </form>
        </div>

        <div className="section-card">
          <h2>Orders Made</h2>
          {orders.length === 0 ? (
            <p className="empty-msg">No orders have been made yet. Place an order from any product page to see it here.</p>
          ) : (
            <div className="orders-summary">
              {orders.map((order, index) => (
                <div className="order-summary-card" key={`${order._id}-${index}`}>
                  <img src={order.orderItems?.[0]?.image || order.image} alt={order.orderItems?.[0]?.title || order.title} />
                  <div>
                    <h3>{order.orderItems?.[0]?.title || order.title}</h3>
                    <p>Items: {order.orderItems?.reduce((sum, item) => sum + item.quantity, 0)}</p>
                    <p>Total: ${order.totalPrice?.toFixed(2) || order.price}</p>
                    <p className="order-date">Ordered on: {new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="content section-card help-center">
        <h2>Help Center</h2>
        <p>Ask a question about the website, orders, cart, or account settings.</p>
        <form onSubmit={handleHelpSubmit} className="help-form">
          <label htmlFor="query">Your question</label>
          <textarea
            id="query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type your question here..."
            rows="4"
          />
          <button type="submit">Ask Help Center</button>
        </form>
        {answer && <div className="help-answer">{answer}</div>}
      </section>
    </>
  );
}

export default Account;
