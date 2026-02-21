import React from 'react';
import { useCart } from '../hooks/useCart';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  const total = getCartTotal();

  return (
    <div className="container" style={{ minHeight: '60vh', marginTop: '2rem' }}>
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="no-products">
          <h2>Your cart is empty</h2>
          <p>
            <Link to="/" style={{ color: '#667eea', textDecoration: 'underline' }}>
              Continue shopping
            </Link>
          </p>
        </div>
      ) : (
        <div>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #ddd' }}>
                <th style={{ textAlign: 'left', padding: '1rem' }}>Product</th>
                <th style={{ textAlign: 'center', padding: '1rem' }}>Price</th>
                <th style={{ textAlign: 'center', padding: '1rem' }}>Quantity</th>
                <th style={{ textAlign: 'center', padding: '1rem' }}>Total</th>
                <th style={{ textAlign: 'center', padding: '1rem' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item._id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '1rem' }}>{item.name}</td>
                  <td style={{ textAlign: 'center', padding: '1rem' }}>₹{item.price.toLocaleString('en-IN')}</td>
                  <td style={{ textAlign: 'center', padding: '1rem' }}>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item._id, parseInt(e.target.value))}
                      style={{ width: '60px', padding: '0.5rem', textAlign: 'center' }}
                    />
                  </td>
                  <td style={{ textAlign: 'center', padding: '1rem' }}>
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </td>
                  <td style={{ textAlign: 'center', padding: '1rem' }}>
                    <button
                      className="btn btn-secondary"
                      onClick={() => removeFromCart(item._id)}
                      style={{ width: '80px' }}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <h2 style={{ marginBottom: '1rem' }}>Cart Summary</h2>
              <div style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
                <strong>Total: ₹{total.toLocaleString('en-IN')}</strong>
              </div>
              <button className="btn btn-primary" style={{ marginRight: '1rem' }}>
                Checkout
              </button>
              <button className="btn btn-secondary" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </div>

          <Link to="/" style={{ color: '#667eea', textDecoration: 'underline' }}>
            ← Continue Shopping
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
