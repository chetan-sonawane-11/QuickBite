import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <h1>🍕 Food Delivery App</h1>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/restaurants">Restaurants</Link>
          
          {user ? (
            <>
              {user.userType === 'users' && (
                <>
                  <Link to="/cart">Cart</Link>
                  <Link to="/orders">My Orders</Link>
                </>
              )}
              {user.userType === 'restaurants' && (
                <Link to="/restaurant/dashboard">Dashboard</Link>
              )}
              {user.userType === 'delivery' && (
                <Link to="/delivery/dashboard">Dashboard</Link>
              )}
              <button onClick={handleLogout} className="btn btn-secondary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;


