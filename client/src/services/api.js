// API Service - Axios Configuration and API Calls
import axios from 'axios'

// Create axios instance with base URL
const API = axios.create({
  baseURL: 'http://localhost:5001/api',
})

// Add token to request headers if it exists
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Handle response errors
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // If token is expired or invalid, redirect to login
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// API ENDPOINTS

/**
 * Register new user (Sign Up)
 * @param {Object} userData - User registration data
 * @returns {Promise} Response with token and user data
 */
export const registerUser = (userData) => {
  return API.post('/auth/signup', userData).then(response => response.data)
}

/**
 * Login user
 * @param {Object} credentials - Email and password
 * @returns {Promise} Response with token and user data
 */
export const loginUser = (credentials) => {
  return API.post('/auth/login', credentials).then(response => response.data)
}

/**
 * Get current user profile (Protected route)
 * @returns {Promise} Response with user profile data
 */
export const getUserProfile = () => {
  return API.get('/auth/profile').then(response => response.data)
}

export default API
