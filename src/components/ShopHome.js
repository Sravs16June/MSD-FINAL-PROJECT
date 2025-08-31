// components/ShopHome.js
import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './ShopHome.css';

const ShopHome = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Wave animation effect
    const waveOverlay = document.querySelector('.wave-overlay');
    if (waveOverlay) {
      setTimeout(() => {
        waveOverlay.style.animation = 'waveSlide 2s ease-out forwards, waveFade 0.5s ease-out 2s forwards';
      }, 100);
    }
  }, []);

  const logout = () => {
    // Clear any authentication tokens or user data from localStorage
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    
    // Show logout message
    alert('You have been logged out successfully!');
    
    // Redirect to login page
    navigate('/login');
  };

  return (
    <div className="shop-home">
      <div className="wave-overlay"></div>

      <header>
        <div className="logo">Shop N Save</div>
        <nav>
          <Link to="/shophome">Home</Link>
          <Link to="#">Products</Link>
          <Link to="#">Recipes</Link>
          <Link to="#">Deals</Link>
          <Link to="#">Contact</Link>
        </nav>
        <button onClick={logout} className="logout-btn">Logout</button>
      </header>

      <section className="hero">
        <div className="hero-text">
          <h1>Fresh Groceries Delivered to Your Door</h1>
          <p>AI-powered shopping, meal planning, and more — all in one place.</p>
          <a href="#products" className="cta">Shop Now</a>
        </div>
      </section>

      <section className="categories" id="products">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          <div className="category-card">
            <img src="https://assets.oyegifts.com/flowers-n-gifts/vendordata/product/5-kg-small-fresh-fruits-basket.jpg" alt="Fruits" />
            <h3>Fruits</h3>
          </div>
          <div className="category-card">
            <img src="https://img.freepik.com/premium-vector/fresh-vegetables-basket-vector_1023984-32080.jpg" alt="Vegetables" />
            <h3>Vegetables</h3>
          </div>
          <div className="category-card">
            <img src="https://wrapshap.com/cdn/shop/files/EidHamper2.jpg?v=1711617687&width=1445" alt="Snacks" />
            <h3>Snacks</h3>
          </div>
          <div className="category-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOLU9af6GSr8m1YpbB20SdSzs_F5Wo1Ci9iw&s" alt="Frozen Foods" />
            <h3>Frozen Foods</h3>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>AI Meal Planner</h3>
          <p>Get personalized grocery suggestions based on your lifestyle.</p>
        </div>
        <div className="feature-card">
          <h3>Pantry Scanner</h3>
          <p>Scan your fridge and find recipes instantly.</p>
        </div>
        <div className="feature-card">
          <h3>Local & Fresh</h3>
          <p>Farm-to-table freshness at your fingertips.</p>
        </div>
      </section>

      <footer>
        <p>&copy; 2025 ShopNSave. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ShopHome;