import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const isLoggedIn = !!token;

  let username = '';

  // Extract name from token if logged in
  if (token) {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      if (payload.email) {
        username = payload.email.split('@')[0];
        username = username.charAt(0).toUpperCase() + username.slice(1); // Capitalize
      }
    } catch (err) {
      console.error('Failed to decode token:', err);
    }
  }

  const logoutUser = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        🍳 RecipeShare
      </Link>

      <div className="nav-links">
        <Link to="/" className="nav-link">🏠 Home</Link>
        {isLoggedIn && <Link to="/add" className="nav-link">➕ Add Recipe</Link>}
        {isLoggedIn && <Link to="/my-dishes" className="nav-link">🍽️ My Dishes</Link>}
        {!isLoggedIn ? (
          <>
            <Link to="/login" className="nav-link">🔐 Login</Link>
            <Link to="/register" className="nav-link">📝 Register</Link>
          </>
        ) : (
          <button onClick={logoutUser} className="btn btn-danger btn-sm">
            🚪 Logout
          </button>
        )}
      </div>

      {/* Display logged in username if available */}
      {isLoggedIn && (
        <div className="nav-user">
          👤 Logged in: <span className="nav-username">{username}</span>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
