# Installation & Configuration Reference

Quick reference for installing and configuring ProInsights.

---

## 📋 Pre-Installation Checklist

- [ ] Node.js v14+ installed
- [ ] npm installed (comes with Node.js)
- [ ] MongoDB Atlas account created
- [ ] Text editor/IDE installed
- [ ] Terminal/Command prompt ready
- [ ] Project folder extracted

---

## 🔧 Installation Steps

### Step 1: Backend Installation

```bash
# Navigate to server directory
cd /Users/wayne/Desktop/ProInsights/server

# Install all dependencies
npm install

# This will install:
# - express (web framework)
# - mongoose (MongoDB driver)
# - bcryptjs (password hashing)
# - jsonwebtoken (JWT tokens)
# - cors (cross-origin requests)
# - dotenv (environment variables)
# - nodemon (development auto-reload)
```

**Expected Output:**
```
added XX packages in Xs
```

### Step 2: Backend Configuration

Edit `.env` file in `/server` directory:

```env
# MongoDB Connection String (from MongoDB Atlas)
MONGODB_URI=mongodb+srv://proinsights_user:Strong_Password_123!@cluster0.xxxxx.mongodb.net/proinsights?retryWrites=true&w=majority

# JWT Secret (must be long and random)
JWT_SECRET=your_random_secret_key_min_32_characters_long_change_in_production_12345678

# JWT Token Expiration
JWT_EXPIRE=7d

# Server Port
PORT=5000

# Environment
NODE_ENV=development

# CORS Configuration (must match frontend URL)
CORS_ORIGIN=http://localhost:5173
```

### Step 3: Frontend Installation

Open **NEW TERMINAL** and run:

```bash
# Navigate to client directory
cd /Users/wayne/Desktop/ProInsights/client

# Install all dependencies
npm install

# This will install:
# - react (UI library)
# - react-router-dom (routing)
# - axios (HTTP requests)
# - vite (build tool)
# - development dependencies
```

**Expected Output:**
```
added XX packages in Xs
```

---

## ▶️ Running the Application

### Option A: Run Both Simultaneously (Recommended)

**Terminal 1 - Backend:**
```bash
cd /Users/wayne/Desktop/ProInsights/server
npm run dev
```

**Terminal 2 - Frontend (New Terminal):**
```bash
cd /Users/wayne/Desktop/ProInsights/client
npm run dev
```

### Option B: Run Separately

**Backend Only:**
```bash
cd server
npm run dev
```

**Frontend Only (in new terminal):**
```bash
cd client
npm run dev
```

---

## ✅ Verify Installation

### Test Backend

```bash
# In terminal/command prompt
curl http://localhost:5000/api/health
```

Expected response:
```json
{"message":"Server is running"}
```

### Test Frontend

Open browser and visit: `http://localhost:5173`

You should see the home page with "Sign Up" and "Login" buttons.

---

## 🧪 Test the Full Application

1. **Open Application**: http://localhost:5173
2. **Click "Sign Up"**
3. **Fill Form**:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Password: password123
   - Confirm Password: password123
4. **Click "Create Account"**
5. **Verify Redirect**: You should be on Dashboard page
6. **Check User Info**: Your details should be displayed
7. **Test Logout**: Click Logout button
8. **Test Login**: Login with your credentials again
9. **Verify**: Dashboard displays your info again

---

## 📦 NPM Commands Reference

### Backend Commands

```bash
# Start development server (auto-reload on changes)
npm run dev

# Start production server
npm start

# List installed packages
npm list

# Update all packages
npm update

# Uninstall a package
npm uninstall package-name
```

### Frontend Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# List installed packages
npm list

# Clean install (remove node_modules and reinstall)
npm ci
```

---

## 🔧 Configuration Reference

### Environment Variables (.env)

| Variable | Purpose | Example |
|----------|---------|---------|
| MONGODB_URI | MongoDB connection string | mongodb+srv://user:pass@cluster.mongodb.net/db |
| JWT_SECRET | Secret key for signing tokens | your_random_secret_key |
| JWT_EXPIRE | Token expiration time | 7d or 30d |
| PORT | Server port | 5000 |
| NODE_ENV | Environment mode | development or production |
| CORS_ORIGIN | Allowed frontend URL | http://localhost:5173 |

### Important Notes
- ❗ Never commit `.env` file to git
- ❗ Change JWT_SECRET in production
- ❗ Use strong, random JWT_SECRET
- ❗ Update CORS_ORIGIN when deploying
- ❗ Keep MongoDB credentials secure

---

## 🚨 Common Installation Issues

### Issue: Port Already in Use

**Error**: `EADDRINUSE: address already in use :::5000`

**Solution**:
```bash
# Option 1: Kill process on port
lsof -ti:5000 | xargs kill -9

# Option 2: Change port in .env
PORT=5001

# Option 3: Wait a moment and restart
```

### Issue: MongoDB Connection Failed

**Error**: `MongoServerError: connect ECONNREFUSED`

**Solutions**:
1. Check MongoDB Atlas cluster is running
2. Verify connection string in .env
3. Check IP whitelist in MongoDB Atlas
4. Verify username and password are correct

### Issue: npm install Failed

**Error**: `npm ERR!`

**Solutions**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall fresh
npm install
```

### Issue: Module Not Found

**Error**: `Cannot find module 'express'`

**Solutions**:
```bash
# Ensure you're in correct directory (server or client)
pwd  # Check current directory

# Check if node_modules exists
ls -la | grep node_modules

# Reinstall if missing
npm install
```

### Issue: CORS Error

**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solutions**:
1. Verify backend is running
2. Check CORS_ORIGIN in .env matches frontend URL
3. Restart backend server
4. Clear browser cache

---

## 📚 Useful Resources

### Official Documentation
- [Node.js Docs](https://nodejs.org/docs/)
- [Express Docs](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [JWT Docs](https://jwt.io/)

### Learning Resources
- React Tutorial: https://react.dev/learn
- Express Tutorial: https://expressjs.com/en/starter/basic-routing.html
- MongoDB Tutorial: https://docs.mongodb.com/manual/introduction/

---

## 🔐 Security Checklist

Before going to production:

- [ ] Change JWT_SECRET to strong random key
- [ ] Update MONGODB_URI with production database
- [ ] Update CORS_ORIGIN to production domain
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS on frontend and backend
- [ ] Implement rate limiting on API
- [ ] Add input validation on all endpoints
- [ ] Review and test all error messages
- [ ] Implement logging
- [ ] Set up monitoring

---

## 🚀 Next Steps After Installation

1. ✅ Verify both servers running
2. ✅ Test sign up functionality
3. ✅ Test login functionality
4. ✅ Check MongoDB for stored data
5. 🔧 Customize user fields (optional)
6. 🎨 Modify styling (optional)
7. 📝 Read comprehensive docs
8. 🧪 Run all test scenarios
9. 🔒 Review security setup
10. 🌐 Plan production deployment

---

## 📞 Troubleshooting Commands

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check if port 5000 is in use
lsof -i :5000

# Check if port 5173 is in use
lsof -i :5173

# Kill process on port
lsof -ti:5000 | xargs kill -9

# List global npm packages
npm list -g --depth=0

# Check npm config
npm config list

# View package.json
cat package.json

# View package-lock.json (size check)
ls -lh package-lock.json
```

---

## 💡 Pro Tips

1. **Keep Servers Running**: Don't close terminal windows while developing
2. **Clear Cache**: If seeing stale changes, clear browser cache (Cmd+Shift+Delete)
3. **Use Postman**: Test API endpoints before frontend
4. **Check Logs**: Always check terminal for error messages
5. **Restart Services**: If stuck, restart both servers
6. **Monitor Ports**: Keep track of which ports are in use
7. **Version Compatibility**: Ensure Node.js is v14+
8. **Regular Saves**: Auto-save usually helps but save manually too
9. **Git Ignore .env**: Add to .gitignore before committing
10. **Documentation**: Refer to code comments frequently

---

## ✨ Quick Verification Checklist

After installation, verify everything:

```bash
# 1. Check Node.js installed
node -v     # Should be v14 or higher

# 2. Check npm installed
npm -v      # Should be v6 or higher

# 3. Check server directory
cd server && npm list    # Should show packages

# 4. Check client directory
cd ../client && npm list # Should show packages

# 5. Test backend
npm run dev  # Should start without errors

# 6. Test frontend (in new terminal)
npm run dev  # Should start without errors

# 7. Open browser to http://localhost:5173
# 8. Verify home page loads
```

---

## 🎯 Installation Summary

Total installation time: **5-10 minutes**

What you get:
- ✅ Complete backend API
- ✅ Complete frontend application
- ✅ Database integration
- ✅ Authentication system
- ✅ Protected routes
- ✅ Responsive design
- ✅ Production-ready code

---

**You're ready to start coding!** 🚀

For detailed information, see the full documentation in README.md
