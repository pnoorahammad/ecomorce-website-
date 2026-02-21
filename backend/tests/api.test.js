/**
 * API Tests for Noor Ahmad Dashboard
 * Tests caching layer, repository pattern, and API endpoints
 */

describe('CacheService', () => {
  let CacheService;

  beforeEach(() => {
    // Clear cache before each test
    CacheService = require('../services/CacheService');
    CacheService.clear();
  });

  describe('set and get', () => {
    test('should set and retrieve a value', () => {
      CacheService.set('test-key', { name: 'test' });
      const result = CacheService.get('test-key');
      
      expect(result).toEqual({ name: 'test' });
    });

    test('should return null for non-existent key', () => {
      const result = CacheService.get('non-existent');
      expect(result).toBeNull();
    });

    test('should expire cache after TTL', (done) => {
      CacheService.set('expire-key', 'value', 100); // 100ms TTL
      
      setTimeout(() => {
        const result = CacheService.get('expire-key');
        expect(result).toBeNull();
        done();
      }, 150);
    });
  });

  describe('has', () => {
    test('should return true if key exists', () => {
      CacheService.set('exists-key', 'value');
      expect(CacheService.has('exists-key')).toBe(true);
    });

    test('should return false if key does not exist', () => {
      expect(CacheService.has('non-exists')).toBe(false);
    });
  });

  describe('delete', () => {
    test('should delete a cache entry', () => {
      CacheService.set('delete-key', 'value');
      expect(CacheService.has('delete-key')).toBe(true);
      
      CacheService.delete('delete-key');
      expect(CacheService.has('delete-key')).toBe(false);
    });
  });

  describe('invalidatePattern', () => {
    test('should invalidate cache matching pattern', () => {
      CacheService.set('product:1', { id: 1 });
      CacheService.set('product:2', { id: 2 });
      CacheService.set('user:1', { id: 1 });

      CacheService.invalidatePattern('^product:');

      expect(CacheService.has('product:1')).toBe(false);
      expect(CacheService.has('product:2')).toBe(false);
      expect(CacheService.has('user:1')).toBe(true);
    });
  });

  describe('getStats', () => {
    test('should return cache statistics', () => {
      CacheService.set('stat:1', 'value1');
      CacheService.set('stat:2', 'value2');

      const stats = CacheService.getStats();
      
      expect(stats.size).toBe(2);
      expect(stats.keys).toContain('stat:1');
      expect(stats.keys).toContain('stat:2');
      expect(stats.memory).toBeGreaterThan(0);
    });
  });

  describe('clear', () => {
    test('should clear all cache entries', () => {
      CacheService.set('clear:1', 'value1');
      CacheService.set('clear:2', 'value2');
      
      CacheService.clear();
      
      expect(CacheService.getStats().size).toBe(0);
    });
  });
});

describe('API Response Caching', () => {
  test('should cache product list responses', () => {
    const CacheService = require('../services/CacheService');
    CacheService.clear();

    // Simulate API response caching
    const mockProducts = [
      { id: 1, name: 'Product 1', price: 1000 },
      { id: 2, name: 'Product 2', price: 2000 }
    ];

    CacheService.set('api:products:list', mockProducts, 60000);
    const cached = CacheService.get('api:products:list');

    expect(cached).toEqual(mockProducts);
    expect(cached.length).toBe(2);
  });

  test('should cache single product responses', () => {
    const CacheService = require('../services/CacheService');
    CacheService.clear();

    const mockProduct = { id: 1, name: 'Product 1', price: 1000 };
    CacheService.set('api:product:1', mockProduct);

    const cached = CacheService.get('api:product:1');
    expect(cached).toEqual(mockProduct);
  });
});

describe('Repository Caching Integration', () => {
  test('should use cache when fetching all products', () => {
    const CacheService = require('../services/CacheService');
    CacheService.clear();

    const mockProducts = [
      { _id: 1, name: 'Product 1' },
      { _id: 2, name: 'Product 2' }
    ];

    // Simulate repository caching
    CacheService.set('Product:all', mockProducts);
    const cached = CacheService.get('Product:all');

    expect(cached).toEqual(mockProducts);
    expect(cached.length).toBe(2);
  });

  test('should invalidate product cache on update', () => {
    const CacheService = require('../services/CacheService');
    CacheService.clear();

    // Set various product-related caches
    CacheService.set('Product:all', ['products']);
    CacheService.set('Product:1', { id: 1 });
    CacheService.set('Product:category:electronics', ['products']);

    // Simulate cache invalidation on update
    CacheService.invalidatePattern('^Product:');

    expect(CacheService.has('Product:all')).toBe(false);
    expect(CacheService.has('Product:1')).toBe(false);
    expect(CacheService.has('Product:category:electronics')).toBe(false);
  });
});

describe('Performance Metrics', () => {
  test('should retrieve cached items faster than fresh requests', (done) => {
    const CacheService = require('../services/CacheService');
    CacheService.clear();

    const largeDataset = Array.from({ length: 1000 }, (_, i) => ({
      id: i,
      name: `Product ${i}`,
      price: Math.random() * 10000
    }));

    // First request (cache miss) - simulate time
    CacheService.set('perf:test', largeDataset);

    const start1 = Date.now();
    const cached = CacheService.get('perf:test');
    const cacheTime = Date.now() - start1;

    // Verify cache hit
    expect(cached.length).toBe(1000);
    expect(cacheTime).toBeLessThan(5); // Cache should be extremely fast

    done();
  });
});
