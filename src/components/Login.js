// src/components/Login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [activeTab, setActiveTab] = useState('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [signupError, setSignupError] = useState('');
  const navigate = useNavigate();

  const getUsers = () => {
    return JSON.parse(localStorage.getItem("ecoUsers") || "[]");
  };

  const saveUsers = (users) => {
    localStorage.setItem("ecoUsers", JSON.stringify(users));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');

    const users = getUsers();
    const user = users.find((u) => u.email === loginEmail.toLowerCase() && u.password === loginPassword);

    if (user) {
      navigate('/main');
    } else {
      setLoginError("Invalid email or password.");
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setSignupError('');

    if (!signupName || !signupEmail || !signupPassword || !signupConfirmPassword) {
      setSignupError("Please fill out all fields.");
      return;
    }

    if (signupPassword !== signupConfirmPassword) {
      setSignupError("Passwords do not match.");
      return;
    }

    if (signupPassword.length < 6) {
      setSignupError("Password must be at least 6 characters.");
      return;
    }

    let users = getUsers();
    if (users.find((u) => u.email === signupEmail.toLowerCase())) {
      setSignupError("Email already registered.");
      return;
    }

    users.push({ name: signupName, email: signupEmail.toLowerCase(), password: signupPassword });
    saveUsers(users);
    alert(`Welcome ${signupName}, your account has been created! Please log in.`);
    
    // Reset form and switch to login
    setSignupName('');
    setSignupEmail('');
    setSignupPassword('');
    setSignupConfirmPassword('');
    setActiveTab('login');
  };

  return (
    <div className="login-container">
      <div className="login-form-container">
        <svg className="leaf-icon" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
          <path d="M32 12c-15 7-21 24-18 34 8-8 20-13 34-13 12 0 17 3 17 3C59 24 47 15 32 12zm0 0c12 3 27 13 27 37a4 4 0 0 1-4 4c-21 0-46-2-46-4C9 25 23 15 32 12z" />
        </svg>
        <h1 className="login-title">Welcome to Eco Shopping Assistant</h1>
        <div className="login-subtitle">Make sustainable choices &amp; track your eco impact</div>
        
        <div className="tab-btns">
          <button 
            type="button" 
            className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`} 
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button 
            type="button" 
            className={`tab-btn ${activeTab === 'signup' ? 'active' : ''}`} 
            onClick={() => setActiveTab('signup')}
          >
            Sign Up
          </button>
        </div>
        
        <form className={`login-form ${activeTab === 'login' ? 'active' : ''}`} onSubmit={handleLogin}>
          <label htmlFor="login-email">Email</label>
          <input 
            type="email" 
            id="login-email" 
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            required 
            placeholder="you@email.com" 
          />
          
          <label htmlFor="login-password">Password</label>
          <input 
            type="password" 
            id="login-password" 
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            required 
            placeholder="Your password" 
          />
          
          <div className="error-msg">{loginError}</div>
          <input type="submit" value="Log In" />
          
          <div className="form-footer">Forgot your password?</div>
        </form>
        
        <form className={`login-form ${activeTab === 'signup' ? 'active' : ''}`} onSubmit={handleSignup}>
          <label htmlFor="signup-name">Full Name</label>
          <input 
            type="text" 
            id="signup-name" 
            value={signupName}
            onChange={(e) => setSignupName(e.target.value)}
            required 
            placeholder="Your full name" 
          />
          
          <label htmlFor="signup-email">Email</label>
          <input 
            type="email" 
            id="signup-email" 
            value={signupEmail}
            onChange={(e) => setSignupEmail(e.target.value)}
            required 
            placeholder="you@email.com" 
          />
          
          <label htmlFor="signup-password">Password</label>
          <input 
            type="password" 
            id="signup-password" 
            value={signupPassword}
            onChange={(e) => setSignupPassword(e.target.value)}
            required 
            placeholder="Choose a password" 
          />
          
          <label htmlFor="signup-confirm-password">Confirm Password</label>
          <input 
            type="password" 
            id="signup-confirm-password" 
            value={signupConfirmPassword}
            onChange={(e) => setSignupConfirmPassword(e.target.value)}
            required 
            placeholder="Confirm password" 
          />
          
          <div className="error-msg">{signupError}</div>
          <input type="submit" value="Create Account" />
          
          <div className="form-footer">
            Already an eco shopper?{' '}
            <span style={{color: '#388e3c', cursor: 'pointer'}} onClick={() => setActiveTab('login')}>
              Log in
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;