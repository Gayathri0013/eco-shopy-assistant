// components/Account.js
import React from 'react';

function Account() {
  return (
    <>
      <header>
        <h1>Your Account</h1>
        <p>Manage your preferences and eco-impact profile</p>
      </header>
      
      <section className="content">
        <form>
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" placeholder="Your full name" />
          
          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="you@email.com" />
          
          <label htmlFor="password">Password</label>
          <input type="password" id="password" placeholder="Change your password" />
          
          <label htmlFor="preferences">Sustainability Preferences</label>
          <input type="text" id="preferences" placeholder="Your eco-friendly priorities" />
          
          <button type="submit">Update Profile</button>
        </form>
      </section>
    </>
  );
}

export default Account;