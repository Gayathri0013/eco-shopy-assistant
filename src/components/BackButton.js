// src/components/BackButton.js
import React from 'react';
import { Link } from 'react-router-dom';

function BackButton() {
  return (
    <div className="back-button-container">
      <Link to="/main" className="back-button">
        ← Back to Home
      </Link>
    </div>
  );
}

export default BackButton;