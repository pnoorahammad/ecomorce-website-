import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const { getCartCount } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [logoutHover, setLogoutHover] = useState(false);

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    setTimeout(() => navigate('/'), 200);
  };

  return (
    <nav className="navbar" style={{ background: '#233', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <div className="container">
        <div className="nav-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.8rem 0' }}>
          <Link to="/" className="nav-logo" style={{ fontSize: '1.4rem', fontWeight: '600', color: '#fff', textDecoration: 'none' }}>
            🛍️ EcoMorce
          </Link>
          <ul className="nav-links" style={{ display: 'flex', gap: '1.5rem', listStyle: 'none', margin: 0, padding: 0 }}>
            <li><Link to="/" style={{ color: '#fff', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#FFD'} onMouseLeave={(e) => e.target.style.color = '#fff'}>Home</Link></li>
            <li>
              <Link to="/cart" style={{ color: '#fff', textDecoration: 'none', position: 'relative', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#FFD'} onMouseLeave={(e) => e.target.style.color = '#fff'}>
                Cart 
                {getCartCount() > 0 && (
                  <span className="cart-badge" style={{ position: 'absolute', top: '-8px', right: '-10px', background: '#FF5722', color: 'white', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 'bold' }}>
                    {getCartCount()}
                  </span>
                )}
              </Link>
            </li>
            {isAuthenticated ? (
              <>
                <li style={{ borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '1.5rem' }}>
                  <span style={{ color: '#FFD', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    👤 {user?.name || 'User'}
                  </span>
                </li>
                <li>
                  <button 
                    onClick={handleLogout}
                    onMouseEnter={() => setLogoutHover(true)}
                    onMouseLeave={() => setLogoutHover(false)}
                    style={{ 
                      background: logoutHover ? '#FF5722' : 'transparent',
                      color: logoutHover ? 'white' : '#FFD', 
                      border: logoutHover ? 'none' : '1px solid #FFD',
                      padding: '0.4rem 0.8rem',
                      borderRadius: '4px',
                      cursor: 'pointer', 
                      fontSize: '0.9rem',
                      fontWeight: '500',
                      transition: 'all 0.2s'
                    }}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li><Link to="/login" style={{ color: '#fff', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#FFD'} onMouseLeave={(e) => e.target.style.color = '#fff'}>Login</Link></li>
                <li><Link to="/register" style={{ color: '#fff', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#FFD'} onMouseLeave={(e) => e.target.style.color = '#fff'}>Register</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
