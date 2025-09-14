import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/signup', { replace: true });
  };

  return (
    <header className="nav">
      <div className="nav__brand">
        <Link to="/" className="brand">AuthApp</Link>
      </div>
      <nav className="nav__links">
        {isAuthenticated ? (
          <>
            <Link to="/home" className="link">Home</Link>
            <button className="btn btn--ghost" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/signup" className="link">Signup</Link>
            <Link to="/login" className="link">Login</Link>
          </>
        )}
      </nav>
    </header>
  );
}
