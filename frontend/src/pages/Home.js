import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setProducts(PRODUCTS);
      setFilteredProducts(PRODUCTS);
      setLoading(false);
    }, 800);
  }, []);

  useEffect(() => {
    let filtered = products;

    // Apply category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply sorting
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    setFilteredProducts(filtered);
  }, [selectedCategory, searchTerm, products, sortBy]);

  const handleSearch = (e) => {
    e.preventDefault();
    // Search is already filtered via effect
  };

  const categories = ['All', 'Electronics', 'Laptops', 'Mobiles', 'Accessories'];

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', minHeight: '60vh' }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>Loading products...</div>
        <div style={{ animation: 'spin 1s linear infinite', fontSize: '2rem', display: 'inline-block' }}>
          ⏳
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="hero">
        <div className="container">
          <h1>Welcome to EcoMorce</h1>
          <p>Find the best electronics at unbeatable prices</p>
        </div>
      </div>

      <div className="container">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search laptops, phones, accessories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
            style={{ fontSize: '1rem', padding: '0.8rem 1rem', borderRadius: '6px', border: '2px solid #ddd', transition: 'border 0.2s' }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#ddd'}
          />
          <button onClick={handleSearch} style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)' }}>🔍 Search</button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div className="categories">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ padding: '0.5rem', borderRadius: '4px', border: '2px solid #ddd', cursor: 'pointer' }}
          >
            <option value="newest">Sort: Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {loading ? (
          <div className="loading">Loading products...</div>
        ) : filteredProducts.length > 0 ? (
          <div>
            <p style={{ color: '#666', marginBottom: '1rem' }}>Showing {filteredProducts.length} products</p>
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product._id} 
                  product={product}
                  onViewDetails={(product) => console.log('View:', product)}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="no-products">
            <h2>No products found :(</h2>
            <p>Try adjusting your search criteria or browse other categories</p>
            <button 
              className="btn btn-primary"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
              style={{ marginTop: '1rem' }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
