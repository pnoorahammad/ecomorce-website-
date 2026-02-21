/**
 * Base Repository - Abstract pattern for data access
 * Provides common CRUD operations for all repositories
 * Promotes code reusability and consistency across data layers
 */

class BaseRepository {
  constructor(model, cacheService) {
    this.model = model;
    this.cache = cacheService;
  }

  /**
   * Find all documents
   */
  async findAll(options = {}) {
    const cacheKey = `${this.model.modelName}:all`;
    
    // Check cache first
    const cached = this.cache.get(cacheKey);
    if (cached && !options.skip_cache) {
      return cached;
    }

    try {
      const data = await this.model.find(options.query || {});
      
      // Cache result
      this.cache.set(cacheKey, data);
      return data;
    } catch (error) {
      throw new Error(`Error finding all ${this.model.modelName}: ${error.message}`);
    }
  }

  /**
   * Find by ID
   */
  async findById(id) {
    const cacheKey = `${this.model.modelName}:${id}`;
    
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      const data = await this.model.findById(id);
      if (data) {
        this.cache.set(cacheKey, data);
      }
      return data;
    } catch (error) {
      throw new Error(`Error finding ${this.model.modelName} by ID: ${error.message}`);
    }
  }

  /**
   * Find by custom query
   */
  async findOne(query) {
    const cacheKey = `${this.model.modelName}:query:${JSON.stringify(query)}`;
    
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      const data = await this.model.findOne(query);
      if (data) {
        this.cache.set(cacheKey, data);
      }
      return data;
    } catch (error) {
      throw new Error(`Error finding ${this.model.modelName}: ${error.message}`);
    }
  }

  /**
   * Create new document
   */
  async create(data) {
    try {
      const newDoc = new this.model(data);
      const saved = await newDoc.save();
      
      // Invalidate list cache
      this.cache.invalidatePattern(`${this.model.modelName}:all`);
      
      return saved;
    } catch (error) {
      throw new Error(`Error creating ${this.model.modelName}: ${error.message}`);
    }
  }

  /**
   * Update document
   */
  async update(id, data) {
    try {
      const updated = await this.model.findByIdAndUpdate(
        id,
        data,
        { new: true, runValidators: true }
      );

      if (!updated) {
        throw new Error(`${this.model.modelName} not found`);
      }

      // Invalidate caches
      this.cache.delete(`${this.model.modelName}:${id}`);
      this.cache.invalidatePattern(`${this.model.modelName}:all`);

      return updated;
    } catch (error) {
      throw new Error(`Error updating ${this.model.modelName}: ${error.message}`);
    }
  }

  /**
   * Delete document
   */
  async delete(id) {
    try {
      const deleted = await this.model.findByIdAndDelete(id);

      if (!deleted) {
        throw new Error(`${this.model.modelName} not found`);
      }

      // Invalidate caches
      this.cache.delete(`${this.model.modelName}:${id}`);
      this.cache.invalidatePattern(`${this.model.modelName}:all`);

      return deleted;
    } catch (error) {
      throw new Error(`Error deleting ${this.model.modelName}: ${error.message}`);
    }
  }

  /**
   * Find by custom query with pagination
   */
  async findWithPagination(query = {}, page = 1, limit = 10) {
    const cacheKey = `${this.model.modelName}:paginated:${page}:${limit}`;
    
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      const skip = (page - 1) * limit;
      const data = await this.model
        .find(query)
        .skip(skip)
        .limit(limit);

      const total = await this.model.countDocuments(query);

      const result = {
        data,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      };

      this.cache.set(cacheKey, result);
      return result;
    } catch (error) {
      throw new Error(`Error finding paginated ${this.model.modelName}: ${error.message}`);
    }
  }

  /**
   * Count documents
   */
  async count(query = {}) {
    const cacheKey = `${this.model.modelName}:count`;
    
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      const count = await this.model.countDocuments(query);
      this.cache.set(cacheKey, count);
      return count;
    } catch (error) {
      throw new Error(`Error counting ${this.model.modelName}: ${error.message}`);
    }
  }
}

module.exports = BaseRepository;
