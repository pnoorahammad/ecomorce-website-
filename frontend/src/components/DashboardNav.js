import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import '../styles/DashboardNav.css';

const DashboardNav = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="dashboard-nav">
      <div className="nav-container">
        {/* Logo/Brand */}
        <div className="nav-brand" onClick={() => navigate('/')}>
          <div className="nav-logo-icon">🚀</div>
          <div className="nav-logo-text">
            <div className="nav-logo-primary">Noor Ahmad</div>
            <div className="nav-logo-secondary">Dashboard</div>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="nav-menu desktop">
          <button className="nav-link" onClick={() => navigate('/')}>
            📊 Dashboard
          </button>
          <button className="nav-link" onClick={() => navigate('/products')}>
            🛍️ Products
          </button>
          <button className="nav-link" onClick={() => navigate('/analytics')}>
            📈 Analytics
          </button>
          <button className="nav-link" onClick={() => navigate('/about')}>
            ℹ️ About
          </button>
        </div>

        {/* Right Section */}
        <div className="nav-right">
          {/* Cart */}
          <button className="nav-cart" onClick={() => navigate('/cart')}>
            🛒 Cart
            {getCartCount() > 0 && (
              <span className="nav-badge">{getCartCount()}</span>
            )}
          </button>

          {/* Profile Dropdown */}
          <div className="nav-profile">
            <button
              className="nav-profile-btn"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              👤 {user?.email?.split('@')[0] || 'Profile'}
              <span className={`dropdown-arrow ${isProfileOpen ? 'open' : ''}`}>▼</span>
            </button>

            {isProfileOpen && (
              <div className="nav-dropdown">
                <div className="dropdown-header">
                  {user?.email}
                </div>
                <button className="dropdown-item" onClick={() => navigate('/settings')}>
                  ⚙️ Settings
                </button>
                <button className="dropdown-item" onClick={() => navigate('/profile')}>
                  👤 My Profile
                </button>
                <button className="dropdown-item" onClick={() => navigate('/orders')}>
                  📦 My Orders
                </button>
                <hr />
                <button className="dropdown-item logout" onClick={handleLogout}>
                  🚪 Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="nav-toggle mobile"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="nav-mobile-menu">
          <button className="nav-link" onClick={() => {
            navigate('/');
            setIsMenuOpen(false);
          }}>
            📊 Dashboard
          </button>
          <button className="nav-link" onClick={() => {
            navigate('/products');
            setIsMenuOpen(false);
          }}>
            🛍️ Products
          </button>
          <button className="nav-link" onClick={() => {
            navigate('/analytics');
            setIsMenuOpen(false);
          }}>
            📈 Analytics
          </button>
          <button className="nav-link" onClick={() => {
            navigate('/about');
            setIsMenuOpen(false);
          }}>
            ℹ️ About
          </button>
        </div>
      )}
    </nav>
  );
};

export default DashboardNav;
