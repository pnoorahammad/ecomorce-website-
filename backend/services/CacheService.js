/**
 * Cache Service - In-memory caching layer for API responses
 * Provides fast data retrieval and reduces database queries
 * Implements TTL (Time To Live) for automatic cache expiration
 */

class CacheService {
  constructor() {
    this.cache = new Map();
    this.timers = new Map();
  }

  /**
   * Set value in cache with optional TTL (milliseconds)
   * @param {string} key - Cache key
   * @param {*} value - Value to cache
   * @param {number} ttl - Time to live in milliseconds (default: 5 minutes)
   */
  set(key, value, ttl = 5 * 60 * 1000) {
    // Clear existing timer
    if (this.timers.has(key)) {
      clearTimeout(this.timers.get(key));
    }

    // Set cache value
    this.cache.set(key, {
      value,
      createdAt: Date.now(),
      expiresAt: Date.now() + ttl
    });

    // Auto-expire after TTL
    const timer = setTimeout(() => {
      this.delete(key);
      console.log(`[Cache] Expired: ${key}`);
    }, ttl);

    this.timers.set(key, timer);
    console.log(`[Cache] Set: ${key} (TTL: ${ttl / 1000}s)`);
  }

  /**
   * Get value from cache
   * @param {string} key - Cache key
   * @returns {*} Cached value or null
   */
  get(key) {
    const item = this.cache.get(key);

    if (!item) {
      return null;
    }

    // Check expiration
    if (Date.now() > item.expiresAt) {
      this.delete(key);
      return null;
    }

    console.log(`[Cache] Hit: ${key}`);
    return item.value;
  }

  /**
   * Check if key exists in cache
   */
  has(key) {
    return this.get(key) !== null;
  }

  /**
   * Delete cache entry
   */
  delete(key) {
    if (this.timers.has(key)) {
      clearTimeout(this.timers.get(key));
      this.timers.delete(key);
    }
    this.cache.delete(key);
    console.log(`[Cache] Deleted: ${key}`);
  }

  /**
   * Clear all cache
   */
  clear() {
    this.timers.forEach(timer => clearTimeout(timer));
    this.cache.clear();
    this.timers.clear();
    console.log(`[Cache] Cleared all`);
  }

  /**
   * Get cache statistics
   */
  getStats() {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys()),
      memory: JSON.stringify(Array.from(this.cache.entries())).length
    };
  }

  /**
   * Invalidate cache pattern (e.g., all product-related caches)
   */
  invalidatePattern(pattern) {
    const keys = Array.from(this.cache.keys());
    const regex = new RegExp(pattern);
    
    keys.forEach(key => {
      if (regex.test(key)) {
        this.delete(key);
      }
    });
  }
}

module.exports = new CacheService();
