# Complete Setup Instructions

Follow these detailed steps to set up the ProInsights Authentication System.

## Prerequisites

- **Node.js**: v14 or higher ([Download](https://nodejs.org/))
- **npm**: Comes with Node.js
- **MongoDB Atlas Account**: Free tier available ([Sign Up](https://www.mongodb.com/cloud/atlas))
- **Text Editor**: VS Code recommended

---

## Part 1: MongoDB Atlas Setup

### 1.1 Create MongoDB Account
1. Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Try Free"
3. Sign up with email or Google
4. Verify your email

### 1.2 Create a Cluster
1. Click "Create a Deployment"
2. Select "M0 Free" tier
3. Choose your preferred region (closest to you)
4. Click "Create Deployment"
5. Wait for cluster to be created (2-3 minutes)

### 1.3 Create Database User
1. Click "Security" → "Database Access"
2. Click "Add New Database User"
3. Set username: `proinsights_user`
4. Set password: `Strong_Password_123!` (remember this)
5. Click "Create Database User"

### 1.4 Get Connection String
1. Click "Deployment" → "Databases"
2. Find your cluster and click "Connect"
3. Select "Drivers" (not "Connect from Application")
4. Select "Node.js" driver
5. Copy the connection string
6. It should look like: `mongodb+srv://proinsights_user:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

### 1.5 Whitelist IP Address
1. Click "Security" → "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

---

## Part 2: Backend Setup

### 2.1 Navigate to Server Directory
```bash
cd /Users/wayne/Desktop/ProInsights/server
```

### 2.2 Install Dependencies
```bash
npm install
```

This installs:
- express (web framework)
- mongoose (MongoDB connector)
- bcryptjs (password hashing)
- jsonwebtoken (JWT handling)
- cors (CORS middleware)
- dotenv (environment variables)
- nodemon (development auto-reload)

### 2.3 Configure Environment Variables

Open `.env` file and update:

```
# Replace with your MongoDB connection string
MONGODB_URI=mongodb+srv://proinsights_user:Strong_Password_123!@cluster0.xxxxx.mongodb.net/proinsights?retryWrites=true&w=majority

# Change this to a random secure key
JWT_SECRET=your_random_secret_key_min_32_characters_long_12345

# Keep as is for development
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### 2.4 Start Backend Server

#### Development Mode (with auto-reload):
```bash
npm run dev
```

#### Production Mode:
```bash
npm start
```

### 2.5 Verify Backend is Running

You should see:
```
MongoDB Connected: cluster0.xxxxx.mongodb.net
Server running on port 5000
```

Test the health check:
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{"message":"Server is running"}
```

---

## Part 3: Frontend Setup

### 3.1 Open New Terminal and Navigate to Client Directory

```bash
cd /Users/wayne/Desktop/ProInsights/client
```

### 3.2 Install Dependencies
```bash
npm install
```

This installs:
- react (UI library)
- react-router-dom (routing)
- axios (HTTP requests)
- vite (build tool)

### 3.3 Start Frontend Server

```bash
npm run dev
```

### 3.4 Verify Frontend is Running

You should see:
```
VITE v4.1.0 ready in X ms
➜  Local:   http://localhost:5173/
```

---

## Part 4: Test the Application

### 4.1 Open Application

Open your browser and go to: `http://localhost:5173`

You should see the home page with "Sign Up" and "Login" buttons.

### 4.2 Test Sign Up

1. Click "Sign Up" button
2. Fill the form:
   ```
   First Name: John
   Last Name: Doe
   Email: john@example.com
   Password: SecurePass123
   Confirm Password: SecurePass123
   ```
3. Click "Create Account"
4. You should be redirected to Dashboard showing your info

### 4.3 Test Logout

1. Click "Logout" button on Dashboard
2. You should be redirected to Login page

### 4.4 Test Login

1. Enter email: `john@example.com`
2. Enter password: `SecurePass123`
3. Click "Login"
4. Dashboard should display your info again

### 4.5 Test Error Cases

Try these to verify error handling:

**Invalid Email Format:**
- Try signup with: `notanemail`
- Should show error: "Please enter a valid email"

**Password Too Short:**
- Try signup with password: `abc123`
- Should show error: "Password must be at least 8 characters"

**Passwords Don't Match:**
- Enter different passwords in password fields
- Should show error: "Passwords do not match"

**Duplicate Email:**
- Try signing up with same email again
- Should show error: "Email already registered"

**Wrong Password:**
- Try logging in with correct email but wrong password
- Should show error: "Invalid credentials"

---

## Part 5: Verify in MongoDB

### 5.1 Check Stored Data

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Deployment" → "Databases"
3. Click "Browse Collections"
4. You should see:
   - Database: `proinsights`
   - Collection: `users`
   - User documents with hashed passwords

### 5.2 Verify Password Hashing

1. Expand a user document
2. Check the `password` field
3. It should look like: `$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx...`
4. This is the bcrypt hash (never store plain text!)

---

## Part 6: Make API Requests (Optional)

### Using Postman or cURL

#### 6.1 Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane@example.com",
    "password": "Password123",
    "confirmPassword": "Password123"
  }'
```

#### 6.2 Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jane@example.com",
    "password": "Password123"
  }'
```

Copy the `token` from response.

#### 6.3 Get Profile (Protected Route)
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Part 7: Troubleshooting

### Issue: MongoDB Connection Failed

**Error:** `MongoServerError: bad auth`

**Solutions:**
1. Verify username and password in connection string
2. Check if user was created in MongoDB Atlas
3. Verify IP whitelist includes your IP

### Issue: CORS Error

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solutions:**
1. Verify `.env` has correct `CORS_ORIGIN=http://localhost:5173`
2. Ensure backend server is running
3. Check both servers are on correct ports

### Issue: Port Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solutions:**
1. Change port in `.env`: `PORT=5001`
2. Or kill process using port: `lsof -ti:5000 | xargs kill -9`

### Issue: Cannot Find Module

**Error:** `Cannot find module 'express'`

**Solutions:**
1. Ensure you ran `npm install` in correct directory
2. Check `node_modules` folder exists
3. Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Issue: Token Expired

**Error:** `Not authorized to access this route`

**Solutions:**
1. Clear `localStorage`: Open browser console and run `localStorage.clear()`
2. Refresh page and login again
3. To extend token time, change `JWT_EXPIRE=30d` in `.env`

---

## Part 8: Development Workflow

### Recommended Setup

Keep both terminals open and running:

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```

### Making Changes

**Backend Changes:**
1. Edit files in `server/` directory
2. Server auto-reloads (thanks to nodemon)
3. Refresh browser to test

**Frontend Changes:**
1. Edit files in `client/` directory
2. Browser auto-reloads (thanks to Vite)

---

## Part 9: Production Deployment (Next Steps)

When ready for production:

### Backend Deployment
1. Host on Heroku, AWS, or DigitalOcean
2. Update environment variables
3. Use strong JWT_SECRET
4. Enable HTTPS
5. Update CORS_ORIGIN to production domain

### Frontend Deployment
1. Build: `npm run build`
2. Deploy `dist/` folder to Vercel, Netlify, or similar
3. Update API base URL to production backend
4. Use production MongoDB Atlas cluster

---

## Part 10: Customization

### Add More User Fields

**Example: Add Phone Number**

1. Update backend model:
   ```javascript
   // server/models/User.js
   phone: {
     type: String,
     required: true,
     validate: { ... }
   }
   ```

2. Update signup controller

3. Update signup form in frontend

4. Update dashboard to display phone

### Add Email Verification

1. Install nodemailer
2. Send verification email on signup
3. Add verified flag to User model
4. Verify before allowing login

### Add Password Reset

1. Create `/api/auth/forgot-password` endpoint
2. Send reset link via email
3. Create reset form page
4. Update password securely

---

## Summary Checklist

- ✅ MongoDB Atlas account created
- ✅ Cluster and user created
- ✅ Connection string obtained
- ✅ `.env` file configured
- ✅ Backend dependencies installed
- ✅ Frontend dependencies installed
- ✅ Both servers running
- ✅ Application tested in browser
- ✅ Sign up, login, logout working
- ✅ Data visible in MongoDB
- ✅ Error handling verified

---

## Need Help?

1. **Read Code Comments**: All sections are explained
2. **Check README.md**: Detailed project documentation
3. **Review .env**: Verify all configurations
4. **Check Browser Console**: Look for errors
5. **Check Terminal**: Look for server errors

---

Congratulations! Your full-stack authentication system is ready! 🎉

Next: Customize it further and deploy to production.
