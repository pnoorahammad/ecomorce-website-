import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { PRODUCTS } from '../data/products';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState('');
  const [imageLoaded, setImageLoaded] = useState(false);

  const product = PRODUCTS.find(p => p._id === id);

  if (!product) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '3rem', minHeight: '60vh' }}>
        <h2>Product not found</h2>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Back to Home</button>
      </div>
    );
  }

  const originalPrice = Math.round(product.price / (1 - product.discount / 100));
  const discountAmount = originalPrice - product.price;

  const handleAddToCart = () => {
    if (product.stock <= 0) {
      setError('Out of stock');
      return;
    }
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      navigate('/cart');
    }, 1500);
  };

  return (
    <div className="container" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      <button 
        onClick={() => navigate('/')}
        style={{ background: 'none', border: 'none', color: '#667eea', cursor: 'pointer', fontSize: '0.95rem', marginBottom: '1rem', textDecoration: 'underline' }}
      >
        ← Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginTop: '2rem' }}>
        {/* Product Image */}
        <div>
          <div 
            style={{ 
              width: '100%', 
              height: '450px', 
              background: product.color || '#f5f5f5', 
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
              animation: 'fadeIn 0.6s ease-in-out'
            }}
          >
            {product.imageUrl && imageLoaded && (
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover',
                  animation: 'slideInImage 0.5s ease-out'
                }}
                onLoad={() => setImageLoaded(true)}
              />
            )}
            {!imageLoaded && (
              <div style={{ textAlign: 'center', animation: 'pulse 2s infinite' }}>
                <span style={{ fontSize: '6rem', opacity: 0.8 }}>{product.image}</span>
                <p style={{ marginTop: '1rem', color: '#fff', fontSize: '0.95rem' }}>Loading image...</p>
              </div>
            )}
          </div>
          {product.stock <= 2 && (
            <p style={{ color: '#C62828', fontSize: '0.9rem', marginTop: '0.5rem' }}>⚠️ Only {product.stock} left in stock!</p>
          )}
        </div>

        {/* Product Details */}
        <div>
          <h1 style={{ marginTop: 0 }}>{product.name}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <div style={{ fontSize: '1rem' }}>
              {'⭐'.repeat(Math.round(product.rating))} <span style={{ color: '#666' }}>({product.rating})</span>
            </div>
            <span style={{ background: '#FF9F00', color: 'white', padding: '0.3rem 0.7rem', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 'bold' }}>
              {product.discount}% OFF
            </span>
          </div>

          {/* Pricing */}
          <div style={{ background: '#f5f5f5', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#212121' }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span style={{ fontSize: '1.1rem', color: '#999', textDecoration: 'line-through' }}>
                ₹{originalPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <span style={{ fontSize: '0.95rem', color: '#388E3C', fontWeight: 'bold' }}>
              You save ₹{discountAmount.toLocaleString('en-IN')}
            </span>
          </div>

          {/* Description */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ marginTop: 0, marginBottom: '0.5rem', fontSize: '1rem' }}>Description</h3>
            <p style={{ color: '#555', lineHeight: '1.5', fontSize: '0.95rem' }}>{product.description}</p>
          </div>

          {/* About */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ marginTop: 0, marginBottom: '0.5rem', fontSize: '1rem' }}>About</h3>
            <p style={{ color: '#555', lineHeight: '1.5', fontSize: '0.95rem' }}>{product.about}</p>
          </div>

          {/* Info Box */}
          <div style={{ background: '#E8F5E9', padding: '1rem', borderRadius: '4px', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            <div style={{ marginBottom: '0.5rem' }}>✓ Free Delivery on orders above ₹499</div>
            <div style={{ marginBottom: '0.5rem' }}>✓ Cash on Delivery available</div>
            <div>✓ 7 Days Easy Returns</div>
          </div>

          {/* Quantity Selector */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.95rem' }}>Quantity:</label>
            <select 
              value={quantity} 
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              style={{ 
                padding: '0.6rem 0.8rem', 
                borderRadius: '6px', 
                border: '1px solid #ddd',
                fontSize: '0.95rem',
                cursor: 'pointer',
                background: 'white',
                minWidth: '80px'
              }}
            >
              {[1, 2, 3, 4, 5].map(q => (
                <option key={q} value={q}>{q}</option>
              ))}
            </select>
          </div>

          {/* Error Message */}
          {error && <div className="error" style={{ marginBottom: '1rem', color: '#C62828', fontSize: '0.9rem' }}>{error}</div>}

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              className="btn add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              style={{ 
                flex: 1, 
                padding: '1rem', 
                opacity: product.stock <= 0 ? 0.5 : 1,
                cursor: product.stock <= 0 ? 'not-allowed' : 'pointer',
                background: added ? '#4CAF50' : '#667eea',
                fontWeight: '600',
                fontSize: '1rem',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                transition: 'all 0.3s ease',
                transform: added ? 'scale(1.02)' : 'scale(1)',
                boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                animation: added ? 'popOut 0.6s ease-out' : 'none'
              }}
            >
              {added ? '✅ Added to Cart!' : '🛒 Add to Cart'}
            </button>
            <button 
              className="btn buy-now-btn"
              disabled={product.stock <= 0}
              style={{ 
                flex: 1, 
                padding: '1rem', 
                background: '#FF9F00', 
                color: 'white', 
                border: 'none',
                fontWeight: '600',
                fontSize: '1rem',
                borderRadius: '8px',
                cursor: product.stock <= 0 ? 'not-allowed' : 'pointer',
                opacity: product.stock <= 0 ? 0.5 : 1,
                boxShadow: '0 4px 12px rgba(255, 159, 0, 0.3)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => product.stock > 0 && (e.target.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
            >
              💳 Buy Now
            </button>
          </div>

          {/* Seller */}
          <div style={{ background: '#F5F5F5', padding: '1rem', borderRadius: '4px', marginTop: '1.5rem', fontSize: '0.9rem' }}>
            <strong>Sold by: </strong>EcoMorce
            <div style={{ marginTop: '0.5rem', color: '#666', fontSize: '0.85rem' }}>
              ✓ Authorized seller with genuine products
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
