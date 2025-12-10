import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    
    try {
      // Correct axios call with await
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        email,
        password,
      });

      alert("✅ Registration Successful! Please Login.");
      navigate('/login');

    } catch (err) {
      console.error("Full Error:", err);

      if (err.response) {
        alert("❌ Error: " + err.response.data.message);
      } 
      else if (err.request) {
        alert("❌ Network Error: Backend is not responding (check port 5000)");
      } 
      else {
        alert("❌ Something went wrong");
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>MyNotes</h1>

        <div className="auth-nav">
          <span className="active">Register</span>
          <Link to="/login">Login</Link>
        </div>

        <h2>Create Account</h2>

        <form className="auth-form" onSubmit={handleRegister}>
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

          <button type="submit" className="btn-primary">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
