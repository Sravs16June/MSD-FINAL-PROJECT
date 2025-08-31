// components/Login.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login successful!");
    navigate("/shop"); // Redirect to ShopHome page after login
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>LOGIN NOW</h2>
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="enter your email" required />
          <input type="password" placeholder="enter your password" required />
          <button type="submit">Login Now</button>
        </form>
        <p>
          don't have an account? <Link to="/register">register now</Link>
        </p>
      </div>
    </div>
  );
}