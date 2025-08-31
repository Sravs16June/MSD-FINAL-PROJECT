// components/Register.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registration successful!");
    navigate("/login"); // Redirect to login page
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2>REGISTER NOW</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="enter your name" required />
          <input type="email" placeholder="enter your email" required />
          <input type="password" placeholder="enter your password" required />
          <input type="password" placeholder="confirm your password" required />
          <input type="file" required />
          <button type="submit">Register Now</button>
        </form>
        <p>
          already have an account? <Link to="/login">login now</Link>
        </p>
      </div>
    </div>
  );
}