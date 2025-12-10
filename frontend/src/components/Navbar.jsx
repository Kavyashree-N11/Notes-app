import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="header">
      <h1>MyNotes App</h1>
      {token && <button onClick={handleLogout} className="btn-secondary">Logout</button>}
    </div>
  );
};
export default Navbar;