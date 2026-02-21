import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/App.css';
import './styles/index.css';
import './styles/DashboardNav.css';
import DashboardNav from './components/DashboardNav';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductDetail from './pages/ProductDetail';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

// Placeholder pages for dashboard expansion
const Analytics = () => <div className="container" style={{ padding: '3rem 0', textAlign: 'center' }}>📈 Analytics Dashboard Coming Soon</div>;
const About = () => <div className="container" style={{ padding: '3rem 0', textAlign: 'center' }}>ℹ️ About Noor Ahmad Coming Soon</div>;
const Settings = () => <div className="container" style={{ padding: '3rem 0', textAlign: 'center' }}>⚙️ Settings Coming Soon</div>;
const Profile = () => <div className="container" style={{ padding: '3rem 0', textAlign: 'center' }}>👤 Profile Coming Soon</div>;
const Orders = () => <div className="container" style={{ padding: '3rem 0', textAlign: 'center' }}>📦 Orders Coming Soon</div>;
const Products = () => <Home />;

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <DashboardNav />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/about" element={<About />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
