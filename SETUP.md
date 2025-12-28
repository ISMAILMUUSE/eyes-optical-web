# Quick Setup Guide

## Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/eyes-optical
   JWT_SECRET=your_super_secret_jwt_key_change_in_production_min_32_chars
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

4. **Start MongoDB** (if running locally)

5. **Seed the database (optional but recommended):**
   ```bash
   node data/seedData.js
   ```

6. **Start the backend server:**
   ```bash
   npm run dev
   ```

   Backend will run on `http://localhost:5000`

## Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

   Frontend will run on `http://localhost:3000`

## Default Credentials (after seeding)

- **Admin User:**
  - Email: `admin@eyesoptical.com`
  - Password: `admin123`

- **Regular User:**
  - Email: `user@eyesoptical.com`
  - Password: `user123`

## Features Ready to Use

✅ Full authentication system  
✅ Product browsing with filters  
✅ Shopping cart  
✅ Checkout process  
✅ Eye test booking  
✅ Search functionality  
✅ Dark mode  
✅ Responsive design  
✅ Animations with Framer Motion  

## Production Build

### Backend:
```bash
cd backend
npm start
```

### Frontend:
```bash
cd frontend
npm run build
# Serve the dist folder with your preferred server
```

## Notes

- Make sure MongoDB is running before starting the backend
- The frontend proxy is configured to forward `/api` requests to `http://localhost:5000`
- Upload folders will be created automatically on first upload
- JWT tokens are stored in localStorage

