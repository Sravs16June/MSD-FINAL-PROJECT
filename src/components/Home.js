// components/Home.js
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <>
      <header>
        <div className="logo">Shop N Save</div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="#">Products</Link>
          <Link to="#">Recipes</Link>
          <Link to="#">Deals</Link>
          <Link to="#">Contact</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-text">
          <h1>Fresh Groceries Delivered to Your Door</h1>
          <p>AI-powered shopping, meal planning, and more — all in one place.</p>
          <Link to="/login" className="cta">Shop Now</Link>
        </div>
      </section>
    </>
  );
}

export default Home;