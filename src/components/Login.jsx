import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Login.css';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1>Welcome to Travel Tailor 🌍</h1>
        <p>Plan your dream trip with ease</p>
        <form onSubmit={handleLogin}>
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Login</button>
        </form>
        <p>Don’t have an account? <Link to="/signup">Sign up</Link></p>
      </div>
    </div>
  );
}
