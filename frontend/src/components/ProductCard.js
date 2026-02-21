import React, { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product, onViewDetails }) => {
  const { addToCart } = useCart();
  const [addedToCart, setAddedToCart] = useState(false);
  const [imageError, setImageError] = useState(false);
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1200);
  };

  const handleView = (e) => {
    e.stopPropagation();
    navigate(`/product/${product._id}`);
  };

  const originalPrice = Math.round(product.price / (1 - (product.discount || 0) / 100));
  const saveAmount = originalPrice - product.price;

  return (
    <div 
      className="product-card" 
      onClick={() => navigate(`/product/${product._id}`)}
      style={{
        borderRadius: '8px',
        overflow: 'hidden',
        background: '#fff',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        transition: 'box-shadow 0.2s, transform 0.2s',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.12)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="product-image" style={{ background: product.color || '#f0f0f0', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {product.imageUrl && !imageError ? (
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={() => setImageError(true)}
            />
          ) : (
            <span style={{ fontSize: '3rem' }}>{product.image}</span>
          )}
        </div>
        {product.discount && (
          <div style={{ position: 'absolute', top: '8px', right: '8px', background: '#FF9F00', color: 'white', padding: '4px 8px', borderRadius: '3px', fontWeight: '600', fontSize: '0.8rem' }}>
            {product.discount}% OFF
          </div>
        )}
      </div>

      <div className="product-info" style={{ padding: '12px' }}>
        <h3 className="product-name" style={{ margin: '0 0 4px 0', fontSize: '0.95rem', height: '2.2rem', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
          {product.name}
        </h3>
        <p className="product-category" style={{ margin: 0, fontSize: '0.75rem', color: '#999', textTransform: 'capitalize' }}>
          {product.category}
        </p>
        
        <div style={{ marginBottom: '0.6rem', marginTop: '0.5rem' }}>
          <span className="product-price" style={{ fontSize: '1.05rem', fontWeight: '600', color: '#212121' }}>
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {originalPrice > product.price && (
            <div style={{ marginTop: '2px' }}>
              <span style={{ textDecoration: 'line-through', color: '#999', fontSize: '0.85rem' }}>
                ₹{originalPrice.toLocaleString('en-IN')}
              </span>
              <span style={{ marginLeft: '0.5rem', color: '#388E3C', fontSize: '0.8rem', fontWeight: '600' }}>
                Save ₹{saveAmount.toLocaleString('en-IN')}
              </span>
            </div>
          )}
        </div>

        <div className="product-rating" style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>
          {'⭐'.repeat(Math.round(product.rating))} 
          <span style={{ color: '#666', marginLeft: '0.3rem' }}>
            ({product.rating})
          </span>
        </div>

        <div className="product-actions" style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn btn-primary" 
            onClick={handleAddToCart}
            style={{
              flex: 1,
              padding: '0.6rem',
              fontSize: '0.85rem',
              fontWeight: '500',
              backgroundColor: addedToCart ? '#4CAF50' : '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
          >
            {addedToCart ? '✓ Added' : 'Add'}
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={handleView}
            style={{
              flex: 1,
              padding: '0.6rem',
              fontSize: '0.85rem',
              fontWeight: '500',
              background: '#f5f5f5',
              color: '#333',
              border: '1px solid #ddd',
              borderRadius: '4px',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
