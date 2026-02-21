/**
 * API Service for Noor Ahmad Dashboard
 * Handles all API calls with built-in caching and error handling
 * Promotes consistency and maintainability
 */

class ApiService {
  constructor() {
    this.baseURL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
    this.cache = new Map();
    this.cacheTTL = 5 * 60 * 1000; // 5 minutes default
  }

  /**
   * Generic request handler with caching
   */
  async request(endpoint, options = {}) {
    const method = options.method || 'GET';
    const cacheKey = `${method}:${endpoint}`;

    // Check cache for GET requests
    if (method === 'GET' && !options.skip_cache) {
      const cached = this._getCache(cacheKey);
      if (cached) {
        console.log(`[API Cache] Hit: ${endpoint}`);
        return cached;
      }
    }

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        },
        body: options.body ? JSON.stringify(options.body) : undefined
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();

      // Cache GET responses
      if (method === 'GET') {
        this._setCache(cacheKey, data);
        console.log(`[API Cache] Set: ${endpoint}`);
      }

      return data;
    } catch (error) {
      console.error(`[API Error] ${endpoint}:`, error);
      throw error;
    }
  }

  /**
   * GET request
   */
  async get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'GET' });
  }

  /**
   * POST request
   */
  async post(endpoint, body, options = {}) {
    return this.request(endpoint, { ...options, method: 'POST', body });
  }

  /**
   * PUT request
   */
  async put(endpoint, body, options = {}) {
    return this.request(endpoint, { ...options, method: 'PUT', body });
  }

  /**
   * DELETE request
   */
  async delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'DELETE' });
  }

  /**
   * Set cache entry
   */
  _setCache(key, value) {
    this.cache.set(key, {
      value,
      expiresAt: Date.now() + this.cacheTTL
    });
  }

  /**
   * Get cache entry
   */
  _getCache(key) {
    const item = this.cache.get(key);
    
    if (!item) {
      return null;
    }

    if (Date.now() > item.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    return item.value;
  }

  /**
   * Clear all cache
   */
  clearCache() {
    this.cache.clear();
    console.log('[API Cache] Cleared all');
  }

  /**
   * Get Products
   */
  async getProducts() {
    return this.get('/products');
  }

  /**
   * Get single product
   */
  async getProduct(id) {
    return this.get(`/products/${id}`);
  }

  /**
   * Search products
   */
  async searchProducts(query) {
    return this.get(`/products/search?q=${query}`);
  }

  /**
   * Get products by category
   */
  async getProductsByCategory(category) {
    return this.get(`/products/category/${category}`);
  }

  /**
   * Create product
   */
  async createProduct(data) {
    // Invalidate products cache
    const cachedKey = 'GET:/products';
    this.cache.delete(cachedKey);
    
    return this.post('/products', data);
  }

  /**
   * Update product
   */
  async updateProduct(id, data) {
    // Invalidate caches
    this.cache.delete(`GET:/products`);
    this.cache.delete(`GET:/products/${id}`);

    return this.put(`/products/${id}`, data);
  }

  /**
   * Delete product
   */
  async deleteProduct(id) {
    // Invalidate caches
    this.cache.delete(`GET:/products`);
    this.cache.delete(`GET:/products/${id}`);

    return this.delete(`/products/${id}`);
  }

  /**
   * User authentication
   */
  async login(email, password) {
    return this.post('/auth/login', { email, password });
  }

  async register(userData) {
    return this.post('/auth/register', userData);
  }

  /**
   * Get cache statistics
   */
  async getCacheStats() {
    return this.get('/cache/stats');
  }
}

export default new ApiService();
