import React, { useState } from 'react';
import ProductList from './components/ProductList';
import AboutUs from './components/AboutUs';
import './App.css';

export default function App() {
  const [showLanding, setShowLanding] = useState(true);

  if (!showLanding) {
    return <ProductList setShowLanding={setShowLanding} />;
  }

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1 style={{ fontSize: '40px', marginBottom: '10px' }}>Welcome to Paradise Nursery</h1>
        <p style={{ fontSize: '20px', marginBottom: '30px' }}>Where Houseplants Find a Home</p>
        <button className="get-started-btn" onClick={() => setShowLanding(false)}>
          Get Started
        </button>
        <AboutUs />
      </div>
    </div>
  );
}