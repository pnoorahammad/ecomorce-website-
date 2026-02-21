/**
 * Product Repository - Data access layer for products
 * Extends BaseRepository with product-specific queries
 */

const BaseRepository = require('./BaseRepository');

class ProductRepository extends BaseRepository {
  /**
   * Find products by category with cache invalidation support
   */
  async findByCategory(category, options = {}) {
    const cacheKey = `Product:category:${category}`;
    
    const cached = this.cache.get(cacheKey);
    if (cached && !options.skip_cache) {
      return cached;
    }

    try {
      const products = await this.model.find({ category });
      this.cache.set(cacheKey, products);
      return products;
    } catch (error) {
      throw new Error(`Error finding products by category: ${error.message}`);
    }
  }

  /**
   * Search products by name or description
   */
  async search(query, options = {}) {
    const cacheKey = `Product:search:${query}`;
    
    const cached = this.cache.get(cacheKey);
    if (cached && !options.skip_cache) {
      return cached;
    }

    try {
      const regex = new RegExp(query, 'i');
      const results = await this.model.find({
        $or: [
          { name: regex },
          { description: regex }
        ]
      });

      this.cache.set(cacheKey, results);
      return results;
    } catch (error) {
      throw new Error(`Error searching products: ${error.message}`);
    }
  }

  /**
   * Find products with price range filter
   */
  async findByPriceRange(minPrice, maxPrice) {
    const cacheKey = `Product:price:${minPrice}:${maxPrice}`;
    
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      const products = await this.model.find({
        price: { $gte: minPrice, $lte: maxPrice }
      });

      this.cache.set(cacheKey, products);
      return products;
    } catch (error) {
      throw new Error(`Error finding products by price: ${error.message}`);
    }
  }

  /**
   * Get Top-rated products
   */
  async getTopRated(limit = 10) {
    const cacheKey = `Product:topRated:${limit}`;
    
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      const products = await this.model
        .find()
        .sort({ rating: -1 })
        .limit(limit);

      this.cache.set(cacheKey, products);
      return products;
    } catch (error) {
      throw new Error(`Error getting top-rated products: ${error.message}`);
    }
  }

  /**
   * Get low stock products
   */
  async getLowStockProducts(threshold = 5) {
    const cacheKey = `Product:lowStock:${threshold}`;
    
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      const products = await this.model.find({
        stock: { $lte: threshold }
      });

      this.cache.set(cacheKey, products);
      return products;
    } catch (error) {
      throw new Error(`Error getting low stock products: ${error.message}`);
    }
  }
}

module.exports = ProductRepository;
