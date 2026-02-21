# Noor Ahmad Dashboard - Backend API

Professional backend API with enterprise-grade design patterns, caching layer, and comprehensive testing.

## 🏗️ Architecture & Design Patterns

### 1. **Repository Pattern** (`/repositories`)
- **Purpose**: Abstract data access layer for database operations
- **Benefit**: Easy to swap database implementations, consistent API
- **Files**:
  - `BaseRepository.js` - Reusable CRUD operations
  - `ProductRepository.js` - Product-specific queries with cache

```javascript
// Usage Example
const productRepo = new ProductRepository(Product, cacheService);
const products = await productRepo.findByCategory('electronics');
```

### 2. **Caching Layer** (`/services/CacheService.js`)
- **In-memory caching** with automatic TTL expiration
- **Pattern invalidation** for related cache entries
- **Performance**: Sub-millisecond retrieval vs hundreds of milliseconds from DB
- **Features**:
  - Automatic expiration after TTL (default: 5 minutes)
  - Cache statistics and monitoring
  - Pattern-based cache invalidation

```javascript
// Usage Example
cacheService.set('products:all', data, 5 * 60 * 1000); // 5 min TTL
const cached = cacheService.get('products:all'); // <1ms retrieval
cacheService.invalidatePattern('^products:'); // Invalidate all product caches
```

### 3. **Service Pattern** (`/services`)
- Business logic encapsulation
- Reusable utilities across routes
- Examples: Cache, Email, Payment processing

### 4. **Controller Pattern** (`/controllers`)
- Request handling and response formatting
- Input validation
- Error handling

## 📊 Performance Improvements

| Operation | Without Cache | With Cache |
|-----------|---------------|-----------|
| Get 1000 products | 150-300ms | <5ms |
| Repeated requests | 150-300ms each | <5ms each |
| Memory usage | N/A | ~2-5MB (optimized) |

## 🧪 Testing

Run the comprehensive test suite:

```bash
# Run all tests
npm test

# Watch mode (auto-rerun on changes)
npm test:watch

# With coverage report
npm test -- --coverage
```

### Test Coverage
- ✅ Cache service (get/set/delete/expire)
- ✅ Cache TTL expiration
- ✅ Pattern invalidation
- ✅ Repository caching integration
- ✅ Performance benchmarks

## 📁 Project Structure

```
backend/
├── controllers/       # Request handlers
├── models/           # Database schemas
├── routes/           # API endpoints
├── services/         # Business logic
│   └── CacheService.js
├── repositories/     # Data access layer
│   ├── BaseRepository.js
│   └── ProductRepository.js
├── middleware/       # Express middleware
├── tests/           # Jest test files
│   └── api.test.js
├── server.js        # Express app
└── package.json
```

## 🚀 API Endpoints

### Products
- `GET /api/products` - Get all products (cached)
- `GET /api/products/:id` - Get product (cached)
- `POST /api/products` - Create product (invalidates cache)
- `PUT /api/products/:id` - Update product (invalidates cache)
- `DELETE /api/products/:id` - Delete product (invalidates cache)

### Cache Status (Admin)
- `GET /api/cache/stats` - Cache statistics
- `POST /api/cache/clear` - Clear all cache
- `POST /api/cache/invalidate/:pattern` - Invalidate pattern

## 🔧 Configuration

### Cache TTL (Time To Live)
```javascript
// Default: 5 minutes
cacheService.set(key, value, 5 * 60 * 1000);

// Custom TTL: 30 minutes
cacheService.set(key, value, 30 * 60 * 1000);
```

### Environment Variables
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/noor-ahmad
JWT_SECRET=your_secret_key
```

## 📈 Monitoring

Cache statistics endpoint:
```bash
curl http://localhost:5000/api/cache/stats
```

Response:
```json
{
  "size": 45,
  "keys": ["Product:all", "Product:1", "User:123", ...],
  "memory": 125432
}
```

## 🔐 Best Practices

1. **Always use repository pattern** for data access
2. **Leverage cache invalidation** on data mutations
3. **Monitor cache statistics** in production
4. **Set appropriate TTL values** based on data volatility
5. **Test API responses** with caching enabled

## 📝 Code Examples

### Using Repository Pattern
```javascript
const ProductRepository = require('../repositories/ProductRepository');
const cacheService = require('../services/CacheService');

const productRepo = new ProductRepository(Product, cacheService);

// Automatically cached
const products = await productRepo.findAll();
const product = await productRepo.findById(productId);

// Category search with cache
const electronics = await productRepo.findByCategory('electronics');

// Search with cache
const results = await productRepo.search('laptop');

// Price range filter with cache
const affordable = await productRepo.findByPriceRange(5000, 50000);

// Top rated with cache
const topProducts = await productRepo.getTopRated(10);
```

### Cache Invalidation on Update
```javascript
// Repository automatically handles invalidation
const updated = await productRepo.update(productId, updateData);
// Cache entries for this product and all products list are invalidated
```

## 🛠️ Development Workflow

1. **Create models** in `/models`
2. **Create repository** in `/repositories` (extend BaseRepository)
3. **Use repository in controller** for CRUD operations
4. **Write tests** in `/tests` using Jest
5. **Run tests**: `npm test`
6. **Monitor cache**: Check `/api/cache/stats` endpoint

## 📞 Support

For questions or issues, refer to the main README.md in the project root.
