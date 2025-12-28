# 👓 Eyes Optical - Premium Eyewear E-Commerce Platform

A modern, full-stack e-commerce platform for an optical shop built with React, TypeScript, Node.js, Express, and MongoDB.

## 🌟 Features

### Frontend
- ✨ Modern, responsive UI with Framer Motion animations
- 🎨 Dark mode support
- 🔍 Global search functionality
- 🛍️ Shopping cart and checkout
- 👁️ Eye test booking system
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Fast performance with Vite
- 🎯 SEO-friendly structure

### Backend
- 🔐 JWT-based authentication
- 🗄️ MongoDB database with Mongoose
- 📦 RESTful API
- 🛒 Shopping cart management
- 📋 Order processing
- 📁 File upload support (prescriptions)
- 🔍 Advanced search and filtering

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/eyes-optical
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

4. (Optional) Seed the database:
```bash
node data/seedData.js
```

This will create:
- Sample categories and products
- Admin user (email: admin@eyesoptical.com, password: admin123)
- Test user (email: user@eyesoptical.com, password: user123)

5. Start the backend server:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 📁 Project Structure

```
eyes-optical/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── utils/           # Utility functions
│   ├── data/            # Seed data
│   ├── uploads/         # Uploaded files
│   └── server.js        # Express server
│
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React context
│   │   ├── utils/       # Utility functions
│   │   └── App.tsx      # Main app component
│   └── package.json
│
└── README.md
```

## 🛣️ API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Products
- `GET /api/products` - Get all products (with filters and search)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category

### Cart
- `GET /api/cart` - Get user cart (protected)
- `POST /api/cart` - Add item to cart (protected)
- `PUT /api/cart/:itemId` - Update cart item (protected)
- `DELETE /api/cart/:itemId` - Remove item from cart (protected)

### Orders
- `POST /api/orders` - Create order (protected)
- `GET /api/orders` - Get user orders (protected)
- `GET /api/orders/:id` - Get single order (protected)

### Eye Test
- `POST /api/eye-test` - Book eye test appointment (protected)
- `GET /api/eye-test` - Get user appointments (protected)
- `GET /api/eye-test/:id` - Get single appointment (protected)

## 🎨 Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router DOM
- Axios
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Multer (file uploads)

## 📝 Features Overview

### Home Page
- Full-screen hero section with auto-sliding carousel (3 images, 2-second intervals)
- Featured products section
- Why choose us section
- Smooth animations with Framer Motion

### Product Pages
- Eyeglasses, Sunglasses, Fashion Glasses, Kids, Accessories
- Advanced filtering (gender, frame type, shape, material, color, price range)
- Sorting options
- Product search

### Product Detail
- Image gallery
- Detailed specifications
- Add to cart functionality
- Quantity selector

### Shopping Cart
- Add/remove items
- Quantity updates
- Price calculations
- Order summary

### Checkout
- Shipping address form
- Payment method selection
- Order confirmation

### Eye Test Booking
- Appointment scheduling
- Prescription file upload
- Lens type selection
- Additional notes

### About Us
- Company story
- Mission, vision, and values
- Timeline
- Why choose us section

### Contact
- Contact form
- Store information
- Social media links
- Map placeholder

## 🔒 Authentication

The app uses JWT tokens for authentication. Tokens are stored in localStorage and automatically included in API requests.

Default credentials (after seeding):
- **Admin**: admin@eyesoptical.com / admin123
- **User**: user@eyesoptical.com / user123

## 🎯 Future Enhancements

- Payment gateway integration
- Email notifications
- Order tracking
- Product reviews and ratings
- Wishlist functionality
- Admin dashboard
- Advanced analytics
- Multi-language support

## 📄 License

This project is open source and available for educational purposes.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, email info@eyesoptical.com or open an issue in the repository.

---

Built with ❤️ for Eyes Optical

