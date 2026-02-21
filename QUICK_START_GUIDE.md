# EcoMorce - Complete E-Commerce Solution

## 🎯 Project Overview

**EcoMorce** is a full-stack e-commerce platform featuring:
- Modern product catalog with search and filtering
- Shopping cart functionality
- User authentication and registration
- Order management system
- Responsive, professional UI
- RESTful API backend

---

## ⚡ Quick Start

### Windows Users
```bash
double-click quick-start.bat
```

### Mac/Linux Users
```bash
bash quick-start.sh
```

### Manual Setup
```bash
# Backend Setup
cd backend
npm install
npm run dev

# Frontend Setup (in new terminal)
cd frontend
npm install
npm start
```

---

## 📂 Project Structure

```
ecomorce/
├── backend/           # Node.js/Express API
├── frontend/          # React Application
├── README.md          # Full Documentation
├── SETUP.md          # Installation Guide
├── PROJECT_STRUCTURE.md  # Detailed Structure
└── QUICK_START.*     # One-click Setup
```

---

## 🎨 Features

### 🛍️ Shopping Features
- **Product Catalog**: Browse products with images and details
- **Categories**: Filter by Electronics, Laptops, Mobiles, Accessories
- **Search**: Real-time product search
- **Shopping Cart**: Add/remove items, update quantities
- **Checkout**: Order creation and management

### 👤 User Features
- **Registration**: Create new account with validation
- **Login**: Secure authentication with JWT
- **Profile**: View user profile
- **Orders**: Track order history and status

### 🔧 Admin Features
- **Product Management**: Add, edit, delete products
- **Order Management**: View and update order status
- **Admin Dashboard Ready**: Infrastructure in place

---

## 💻 Technology Stack

### Backend
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **Security**: bcryptjs

### Frontend
- **Library**: React 18
- **Router**: React Router v6
- **HTTP**: Axios
- **State**: Context API

---

## 🚀 Live URLs

When running locally:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

---

## 📦 Sample Data

10 pre-loaded products:
- 3 Laptops (MacBook, Dell, HP)
- 3 Mobiles (iPhone, Samsung, Pixel)
- 3 Accessories (Cable, Mouse, Keyboard)
- 1 Monitor (Electronics)

---

## 🔐 Authentication

### Register
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword"
}
```

### Login
```json
{
  "email": "john@example.com",
  "password": "securepassword"
}
```

---

## 📋 Key Endpoints

### Products
- `GET /api/products` - All products
- `GET /api/products/:id` - Single product
- `GET /api/products?search=laptop` - Search

### Cart
- `GET /api/cart` - View cart
- `POST /api/cart/add` - Add to cart
- `DELETE /api/cart/:id` - Remove item

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - User orders
- `GET /api/orders/:id` - Single order

---

## 🎓 Learning Points

This project demonstrates:
- Full-stack JavaScript development
- RESTful API design
- React hooks and Context API
- MongoDB data modeling
- User authentication & authorization
- Responsive web design
- Component-based architecture

---

## 📝 Next Steps

1. **Install Dependencies**: Run quick-start script
2. **Explore Code**: Review backend and frontend implementations
3. **Test Features**: Try all shopping features
4. **Customize**: Modify styling, add more products
5. **Deploy**: Prepare for production deployment

---

## 🐛 Troubleshooting

**Issue**: Port 5000 already in use  
**Solution**: Change PORT in `.env` or kill process on port 5000

**Issue**: MongoDB connection error  
**Solution**: Ensure MongoDB is running or update MONGODB_URI in .env

**Issue**: Dependencies not installing  
**Solution**: Clear cache: `npm cache clean --force` then `npm install`

---

## 📖 Documentation

- **SETUP.md** - Detailed installation and configuration
- **README.md** - Complete project documentation
- **PROJECT_STRUCTURE.md** - File and folder breakdown

---

## 💡 Features Ready to Add

- Payment gateway (Stripe/PayPal)
- Email notifications
- Product reviews and ratings
- Wishlist functionality
- Advanced filtering and sorting
- Admin dashboard
- Image uploads
- Order tracking notifications

---

## 📧 Support

For issues or questions:
1. Check the SETUP.md guide
2. Review API endpoint documentation
3. Check browser console for errors
4. Review backend server logs

---

## 🎉 You're All Set!

Your e-commerce platform is ready. Start building amazing shopping experiences!

**Happy Coding! 🚀**
