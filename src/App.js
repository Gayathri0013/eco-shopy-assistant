import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Login from './components/Login';
import Main from './components/Main';
import Clothes from './components/Clothes';
import HomeLiving from './components/HomeLiving';
import AccessoriesBeauty from './components/AccessoriesBeauty';
import Cart from './components/Cart';
import Orders from './components/Orders';
import Account from './components/Account';
import Navigation from './components/Navigation';
import BackButton from './components/BackButton';
import ProductDetails from './components/ProductDetails';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/main" element={<><Navigation /><Main /></>} />
            <Route path="/clothes" element={<><Navigation /><BackButton /><Clothes /></>} />
            <Route path="/home-living" element={<><Navigation /><BackButton /><HomeLiving /></>} />
            <Route path="/accessories-beauty" element={<><Navigation /><BackButton /><AccessoriesBeauty /></>} />
            <Route path="/cart" element={<><Navigation /><Cart /></>} />
            <Route path="/orders" element={<><Navigation /><Orders /></>} />
            <Route path="/account" element={<><Navigation /><Account /></>} />
            <Route path="/product/:id" element={<><Navigation /><BackButton /><ProductDetails /></>} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  </AuthProvider>
  );
}

export default App;
