# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Prerequisites
- Node.js v14+ installed
- MongoDB Atlas account (free tier available)

---

## Step 1: Get MongoDB Connection String

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create/login to your account
3. Create a new cluster (free tier is fine)
4. Click "Connect" and select "Drivers"
5. Copy the connection string
6. Replace `<username>`, `<password>` with your credentials

---

## Step 2: Configure Backend

```bash
cd server

# Install dependencies
npm install

# Edit .env file and update:
# MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster.mongodb.net/proinsights
# JWT_SECRET=your_secure_random_key_here

# Start backend server
npm run dev
```

✅ Backend running at: `http://localhost:5000`

---

## Step 3: Start Frontend (New Terminal)

```bash
cd client

# Install dependencies
npm install

# Start frontend server
npm run dev
```

✅ Frontend running at: `http://localhost:5173`

---

## 4️⃣ Test the Application

### Sign Up Flow
1. Open `http://localhost:5173`
2. Click "Sign Up"
3. Fill in the form with:
   - First Name: `John`
   - Last Name: `Doe`
   - Email: `john@example.com`
   - Password: `password123`
   - Confirm Password: `password123`
4. Click "Create Account"

### Expected Result
✅ User created in MongoDB
✅ JWT token generated
✅ Redirected to Dashboard
✅ User info displayed

### Login Flow
1. Click "Logout" on dashboard
2. Click "Login"
3. Enter email and password
4. Click "Login"

### Expected Result
✅ JWT token verified
✅ User logged in successfully
✅ Redirected to Dashboard

---

## 📁 Project Structure at a Glance

```
ProInsights/
├── server/
│   ├── controllers/      ← API logic
│   ├── models/          ← Database schemas
│   ├── routes/          ← API endpoints
│   ├── middleware/      ← JWT protection
│   ├── config/          ← DB connection
│   ├── .env             ← Environment config
│   └── server.js        ← Main server file
│
└── client/
    ├── src/
    │   ├── pages/       ← Page components
    │   ├── services/    ← API calls
    │   ├── App.jsx      ← Main component
    │   └── App.css      ← Styles
    ├── index.html       ← HTML entry
    └── vite.config.js   ← Vite config
```

---

## 🔑 API Endpoints Reference

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|----------------|
| POST | `/api/auth/signup` | Register new user | ❌ No |
| POST | `/api/auth/login` | Login user | ❌ No |
| GET | `/api/auth/profile` | Get user profile | ✅ Yes |

---

## 🔒 Security Implemented

- ✅ Bcrypt password hashing (10 salt rounds)
- ✅ JWT token authentication (7 day expiry)
- ✅ Protected routes with middleware
- ✅ Form validation (frontend + backend)
- ✅ Email uniqueness validation
- ✅ CORS protection
- ✅ Environment variables for secrets

---

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| MongoDB connection failed | Verify connection string in `.env` and whitelist IP in MongoDB Atlas |
| CORS error | Ensure backend URL matches `CORS_ORIGIN` in `.env` |
| Port already in use | Change `PORT` in `.env` or kill process using that port |
| Token expired | Tokens expire after 7 days - update `JWT_EXPIRE` in `.env` |
| "Not authorized" error | Token not being sent correctly - check localStorage token |

---

## 📚 Key Features Explained

### 1. User Registration
- Validates all fields
- Checks email format
- Ensures password strength (8+ chars)
- Verifies passwords match
- Checks email uniqueness in DB
- Hashes password with bcrypt
- Issues JWT token

### 2. User Login
- Validates email format
- Compares password with hashed version
- Issues JWT token on success
- Returns user data

### 3. Protected Routes
- Dashboard only accessible with valid token
- Token verified via JWT middleware
- Automatic redirect on invalid/expired token

### 4. Responsive Design
- Works on desktop, tablet, mobile
- Gradient background
- Modern UI with shadows and animations
- Form validation with error messages

---

## 🔧 Customization Tips

### Change JWT Expiration
Edit `.env`:
```
JWT_EXPIRE=30d  # Change from 7d to 30d
```

### Change Server Port
Edit `.env`:
```
PORT=3000  # Change from 5000
```

### Change Frontend Port
Edit `client/vite.config.js`:
```javascript
server: {
  port: 3000,  // Change from 5173
}
```

### Add More User Fields
1. Update User model in `server/models/User.js`
2. Update signup controller in `server/controllers/authController.js`
3. Update Signup form in `client/src/pages/Signup.jsx`

---

## 📦 Dependencies Overview

### Backend
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT handling
- `cors` - CORS middleware
- `dotenv` - Environment variables

### Frontend
- `react` - UI library
- `react-router-dom` - Routing
- `axios` - HTTP client
- `vite` - Build tool

---

## 🎯 Next Steps

1. ✅ Complete the quick start above
2. Customize user fields as needed
3. Add more features (profile update, password reset, etc.)
4. Deploy to production
5. Set up CI/CD pipeline

---

## 📞 Support

If you encounter issues:
1. Check the detailed README.md
2. Review code comments for explanations
3. Check .env configuration
4. Verify MongoDB connection
5. Check browser console for errors

---

Happy Coding! 🚀

For detailed information, see [README.md](README.md)
