// src/components/Main.js
import React from 'react';
import { Link } from 'react-router-dom';

function Main() {
  return (
    <>
      <header>
        <h1>Eco Shopping Assistant</h1>
        <p>Your sustainable guide to eco-friendly shopping</p>
      </header>
      
      <section className="columns">
        <Link to="/clothes" className="card-link">
          <div className="card">
            <img src="https://omnitail.net/wp-content/uploads/2021/06/amazon-clothes-sm.png" alt="Sustainable Clothes" />
            <h2>Clothes</h2>
            <p>Discover sustainable fashion made with organic fabrics and ethical production practices.</p>
          </div>
        </Link>
        
        <Link to="/home-living" className="card-link">
          <div className="card">
            <img src="https://paintedcreativity.com/wp-content/uploads/2024/02/Eco-friendly-home_decor.webp" alt="Eco Home & Living" />
            <h2>Home & Living</h2>
            <p>Eco-friendly home essentials and décor that bring sustainability into your daily lifestyle.</p>
          </div>
        </Link>
        
        <Link to="/accessories-beauty" className="card-link">
          <div className="card">
            <img src="https://img.freepik.com/free-photo/top-view-frame-with-care-products-wooden-table_23-2148261058.jpg?semt=ais_hybrid&w=740" alt="Accessories and Beauty" />
            <h2>Accessories & Beauty</h2>
            <p>Shop natural skincare, eco-accessories, and beauty products that are kind to the planet.</p>
          </div>
        </Link>
      </section>
    </>
  );
}

export default Main;