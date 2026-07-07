# ProInsights - Full Stack Authentication System

A modern, secure full-stack authentication system built with React.js, Node.js, Express.js, and MongoDB Atlas.

## Features

- ✅ User registration and login
- ✅ JWT (JSON Web Token) authentication
- ✅ Bcrypt password hashing
- ✅ Protected routes and API endpoints
- ✅ MongoDB Atlas integration
- ✅ Responsive UI design
- ✅ Form validation
- ✅ Error handling
- ✅ Loading states
- ✅ Clean code structure

## Tech Stack

### Frontend
- React.js 18.2
- React Router DOM 6
- Axios
- Vite
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (jsonwebtoken)
- Bcryptjs

### Database
- MongoDB Atlas

## Project Structure

```
ProInsights/
├── client/                 # Frontend (React)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── App.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── server/                 # Backend (Node.js/Express)
    ├── config/
    │   └── db.js
    ├── controllers/
    │   └── authController.js
    ├── middleware/
    │   └── auth.js
    ├── models/
    │   └── User.js
    ├── routes/
    │   └── authRoutes.js
    ├── .env
    ├── server.js
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account

### Step 1: Clone or Extract the Project

```bash
cd ProInsights
```

### Step 2: Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Open `.env` file
   - Update `MONGODB_URI` with your MongoDB Atlas connection string
   - Update `JWT_SECRET` with a secure secret key
   - Update `CORS_ORIGIN` if frontend runs on different port

4. Start the backend server:
```bash
# Development mode (with auto-reload)
npm run dev

# Or production mode
npm start
```

The backend server will run on `http://localhost:5000`

### Step 3: Frontend Setup

1. In a new terminal, navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/proinsights?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

## MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user with username and password
4. Get your connection string
5. Replace `username:password` and `cluster` in the connection string
6. Update the `.env` file with the connection string

## API Endpoints

### POST /api/auth/signup
Register a new user

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com"
  }
}
```

### POST /api/auth/login
Login user

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User logged in successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com"
  }
}
```

### GET /api/auth/profile
Get current user profile (Protected Route)

**Headers:**
```
Authorization: Bearer jwt_token_here
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

## Usage

### User Registration
1. Open `http://localhost:5173`
2. Click on "Sign Up" button
3. Fill in the registration form with:
   - First Name
   - Last Name
   - Email Address
   - Password (minimum 8 characters)
   - Confirm Password
4. Click "Create Account" button
5. You'll be automatically logged in and redirected to dashboard

### User Login
1. From home page, click "Login" button
2. Enter your email and password
3. Click "Login" button
4. You'll be redirected to dashboard on successful login

### Dashboard
- View your profile information
- See your registration date
- Click "Logout" to sign out

## Security Features

### Password Hashing
- Passwords are hashed using bcrypt before storing in MongoDB
- Plain text passwords are never stored
- 10 salt rounds for hashing

### JWT Authentication
- JWT tokens are issued on successful login
- Tokens have expiration time (7 days by default)
- Protected routes verify token before granting access

### Protected Routes
- Dashboard page is only accessible with valid JWT token
- `/api/auth/profile` endpoint requires authentication
- Invalid or expired tokens redirect to login page

### Data Validation
- Frontend validation for all forms
- Backend validation for API requests
- Email format validation
- Password strength requirements
- Unique email validation

## Troubleshooting

### MongoDB Connection Error
- Verify MongoDB Atlas connection string in `.env`
- Check if IP address is whitelisted in MongoDB Atlas
- Ensure username and password are correct

### CORS Error
- Update `CORS_ORIGIN` in `.env` to match frontend URL
- Ensure backend server is running before starting frontend

### JWT Token Expiry
- Tokens expire after 7 days by default
- User will be redirected to login on token expiry
- Update `JWT_EXPIRE` in `.env` to change expiration time

### Port Already in Use
- Backend: Change `PORT` in `.env`
- Frontend: Vite will automatically use next available port

## Development Mode

For development, run both servers:

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

## Production Build

### Frontend Build
```bash
cd client
npm run build
```

Output will be in `client/dist/` directory.

### Backend Production
1. Update `.env` with production values
2. Run: `npm start`

## Code Comments

All important sections of the code are commented to help you understand:
- API endpoints
- Middleware functions
- Database operations
- Frontend components
- Form validations
- Error handling

## License

This project is open source and available under the MIT License.

## Support

For issues or questions:
1. Check the code comments
2. Review the API endpoints documentation
3. Verify environment variables are correctly set
4. Ensure MongoDB Atlas is properly configured

---

Happy Coding! 🚀
