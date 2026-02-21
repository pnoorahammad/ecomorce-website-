# E-Commerce Project Structure
ecomorce/
├── backend/                      # Node.js/Express Backend
│   ├── models/                   # Database Models
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Cart.js
│   ├── controllers/              # Business Logic
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   └── orderController.js
│   ├── routes/                   # API Routes
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   ├── middleware/               # Custom Middleware
│   │   └── authMiddleware.js
│   ├── server.js                 # Main Server File
│   ├── package.json
│   ├── .env                      # Environment Variables
│   └── .gitignore
│
├── frontend/                     # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/           # Reusable Components
│   │   │   ├── Navbar.js
│   │   │   └── ProductCard.js
│   │   ├── pages/                # Page Components
│   │   │   ├── Home.js           # Main product page
│   │   │   ├── Cart.js           # Shopping cart
│   │   │   ├── Login.js          # Login page
│   │   │   └── Register.js       # Registration page
│   │   ├── context/              # Context API
│   │   │   └── CartContext.js
│   │   ├── hooks/                # Custom Hooks
│   │   │   └── useCart.js
│   │   ├── styles/               # CSS Styles
│   │   │   ├── index.css
│   │   │   └── App.css
│   │   ├── App.js                # Main App Component
│   │   ├── index.js              # React Entry Point
│   │   └── package.json
│   └── .gitignore
│
├── README.md                     # Project Documentation
├── SETUP.md                      # Installation Guide
└── PROJECT_STRUCTURE.md          # This File

## Key Features

### Home Page
- Product catalog with categories
- Search functionality
- Filter by category (All, Electronics, Laptops, Mobiles, Accessories)
- Product cards with add to cart button
- Responsive grid layout

### Product Management
- Display products with name, price, rating
- Add products to shopping cart
- View product details
- Search products by name or description

### Shopping Cart
- View all cart items
- Update item quantities
- Remove items from cart
- Calculate total price
- Clear entire cart

### User Management
- User registration with validation
- User login
- Password hashing
- JWT authentication
- Protected routes

### Order Management
- Create orders from cart
- Track order status (pending, confirmed, shipped, delivered)
- View order history
- Admin order management

## Database Models

### User Model
- name, email, password
- avatar, createdAt

### Product Model
- name, description, price
- category, stock, rating
- reviews, createdAt

### Cart Model
- user (reference to User)
- items (array of products)
- totalPrice, updatedAt

### Order Model
- user (reference to User)
- items (array of products)
- totalAmount, status
- shippingInfo, paymentInfo
- createdAt

## API Routes

### Authentication
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/profile

### Products
- GET /api/products
- GET /api/products/:id
- GET /api/products/category/:category
- POST /api/products (admin)
- PUT /api/products/:id (admin)
- DELETE /api/products/:id (admin)

### Cart
- GET /api/cart
- POST /api/cart/add
- DELETE /api/cart/:productId
- PUT /api/cart/:productId
- DELETE /api/cart

### Orders
- POST /api/orders
- GET /api/orders
- GET /api/orders/:id
- PUT /api/orders/:id
- GET /api/orders/admin/all

## Technologies Used

### Backend
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Authentication**: JWT
- **Security**: bcryptjs
- **Validation**: validator

### Frontend
- **Library**: React 18
- **Router**: React Router v6
- **HTTP**: Axios
- **State Management**: Context API
- **Styling**: CSS3

## Getting Started

1. Install Node.js and npm
2. Clone or extract the project
3. Follow SETUP.md for installation steps
4. Start backend: `cd backend && npm run dev`
5. Start frontend: `cd frontend && npm start`
6. Open http://localhost:3000

## Sample Products

The frontend includes 10 sample products:

**Laptops** (3)
- MacBook Pro 16 - $2,499
- Dell XPS 13 - $1,299
- HP Pavilion - $799

**Mobiles** (3)
- iPhone 14 Pro - $999
- Samsung Galaxy S23 - $899
- Google Pixel 7 - $599

**Accessories** (4)
- USB-C Cable - $19.99
- Wireless Mouse - $49.99
- Mechanical Keyboard - $129.99

**Electronics** (1)
- 27" Monitor - $299

## Error Handling

- Validation errors for user input
- Authentication token verification
- Product availability checking
- Cart item quantity validation
- Order status management
- Error messages displayed to users

## Future Enhancements

- Payment gateway integration
- Email notifications
- Admin dashboard
- Product image uploads
- Advanced filtering
- User reviews and ratings
- Wishlist feature
- Order tracking notifications
