# Setup and Installation Guide

## Quick Start

### Prerequisites
- Node.js v14+ installed
- npm or yarn package manager
- MongoDB (optional, can be skipped for testing with mock data)

## Installation Steps

### 1. Backend Setup

```bash
cd ecomorce/backend
npm install
```

**Configure .env file:**
Update `backend/.env` with your settings:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecomorce
JWT_SECRET=your_secure_key_change_in_production
NODE_ENV=development
```

**Start Backend Server:**
```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

Backend will run on: **http://localhost:5000**

### 2. Frontend Setup

```bash
cd ecomorce/frontend
npm install
npm start
```

Frontend will run on: **http://localhost:3000**

## Features Included

✅ **Product Catalog**
- Browse by categories (All, Electronics, Laptops, Mobiles, Accessories)
- Search functionality
- Product filters

✅ **Shopping Cart**
- Add/remove items
- Update quantities
- Cart summary with total

✅ **User Authentication**
- Register new account
- Login user
- Protected routes

✅ **Order Management**
- Create orders
- View order history
- Order status tracking

✅ **Responsive Design**
- Mobile-friendly
- Modern UI
- Professional styling

## Testing the Application

1. **Home Page**: Browse products, use category filters, search
2. **Add to Cart**: Click "Add to Cart" on any product
3. **View Cart**: Click cart icon in navbar
4. **Checkout**: Fill shipping info and create order
5. **Register/Login**: Create account or login to access protected features

## API Testing

Use Postman or curl to test API endpoints:

```bash
# Get all products
curl http://localhost:5000/api/products

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"123456"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"123456"}'
```

## Project Structure

```
ecomorce/
├── README.md
├── SETUP.md (this file)
├── backend/
│   ├── package.json
│   ├── .env
│   ├── server.js
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   └── middleware/
└── frontend/
    ├── package.json
    ├── public/
    └── src/
```

## Troubleshooting

**Port Already in Use**
```bash
# Kill process on port 5000 (backend)
npx kill-port 5000

# Frontend will use 3000 (or next available if taken)
```

**Module Not Found**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**MongoDB Connection Error**
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Or test with mock data in frontend

**CORS Errors**
- Ensure backend is running on :5000
- Check frontend proxy setting in package.json

## Next Steps

1. Set up MongoDB database
2. Test API endpoints
3. Customize styling in `src/styles/`
4. Add more products to database
5. Implement payment gateway
6. Deploy to production

## Support

For issues or questions, check:
- Backend logs in terminal
- Browser console (F12) for frontend errors
- API response in network tab

