// Authentication Routes
const express = require('express');
const router = express.Router();
const { signup, login, getProfile } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// Public Routes
router.post('/signup', signup);  // Register new user
router.post('/login', login);    // Login user

// Protected Routes (require JWT token)
router.get('/profile', protect, getProfile); // Get user profile

module.exports = router;
