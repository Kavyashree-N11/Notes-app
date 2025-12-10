import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log("Attempting to login with:", email); // Debug log

    try {
      // FIX 1: Use 127.0.0.1 to match your working Register page
      const res = await axios.post('http://127.0.0.1:5000/api/auth/login', { 
        email, 
        password 
      });

      // FIX 2: Check if token actually exists before saving
      if (res.data && res.data.token) {
        console.log("Login Success! Token received.");
        localStorage.setItem('token', res.data.token);
        
        // Optional: Force page reload to update Navbar state immediately
        // window.location.href = '/'; 
        navigate('/'); 
      } else {
        alert("❌ Login failed: No token received from server.");
      }

    } catch (err) {
      console.error("Login Error:", err);
      
      // FIX 3: Better Error Messages
      if (err.response) {
        // The server responded (e.g., Wrong Password)
        alert("❌ Error: " + err.response.data.message);
      } else if (err.request) {
        // Server is down or network blocked
        alert("❌ Network Error: Is the backend running?");
      } else {
        alert("❌ An unexpected error occurred.");
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>MyNotes</h1>
        <div className="auth-nav">
          <Link to="/register">Register</Link>
          <span className="active">Login</span>
        </div>
        
        <h2>Welcome Back</h2>
        
        <form className="auth-form" onSubmit={handleLogin}>
          <input 
            type="email" 
            placeholder="Email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          <button type="submit" className="btn-primary">Login</button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;