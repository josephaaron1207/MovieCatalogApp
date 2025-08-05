import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role'); // "admin" or "user"
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <span className="navbar-logo">WATCHSPACE</span>
      <ul>
        {/* Show Movies for guests and users */}
        {(!token || role === 'user') && (
          <li>
            <Link to="/getMovies">Movies</Link>
          </li>
        )}

        {/* Guest links */}
        {!token && (
          <>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register</Link>
            </li>
          </>
        )}

        {/* Logged-in User */}
        {token && role === 'user' && (
          <li>
            <button
              onClick={handleLogout}
              style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
            >
              Logout
            </button>
          </li>
        )}

        {/* Admin links */}
        {token && role === 'admin' && (
          <>
            <li>
              <Link to="/admin">Admin Dashboard</Link>
            </li>
            <li>
              <Link to="/add-movie" id="addMovie">Add Movie</Link>
            </li>
            <li>
              <button
                onClick={handleLogout}
                style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
              >
                Logout
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
