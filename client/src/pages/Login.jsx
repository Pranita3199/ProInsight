import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginUser } from '../services/api'

function Login({ setIsAuthenticated }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  // Remember Me checkbox state
const [rememberMe, setRememberMe] = useState(false)

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  // Validate form data
  const validateForm = () => {
    const newErrors = {}

    // Check if all fields are filled
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!formData.password) newErrors.password = 'Password is required'

    // Email validation
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    return newErrors
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')

    // Validate form
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)

    try {
      // Call login API
      const response = await loginUser({
        email: formData.email,
        password: formData.password,
      })

      // Save token to localStorage
      // localStorage.setItem('token', response.token)
      // setIsAuthenticated(true)

      // Save token based on Remember Me selection
    if (rememberMe) {
      localStorage.setItem('token', response.token)
    } else {
      sessionStorage.setItem('token', response.token)
    }

setIsAuthenticated(true)

      // Show success message and redirect
      setMessage('Login successful! Redirecting to dashboard...')
      setTimeout(() => {
        navigate('/dashboard')
      }, 2000)
    } catch (error) {
      // Handle error
      setMessage(error.response?.data?.message || 'Error logging in. Please try again.')
    } finally {
      setLoading(false)
    }
    
  }

  return (
    <div className="page-container">
      <div className="container">
        <h2>Login</h2>

        {message && (
          <div className={`alert ${message.includes('successful') ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email Input */}
          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
            />
            {errors.email && <p style={{ color: 'red', fontSize: '0.85rem', marginTop: '5px' }}>{errors.email}</p>}
          </div>

          {/* Password Input */}
          <div className="form-group">
            <label htmlFor="password">Password *</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
            />
            {errors.password && <p style={{ color: 'red', fontSize: '0.85rem', marginTop: '5px' }}>{errors.password}</p>}
          </div>

          
          {/* Remember Me and Forgot Password */}
          <div className="login-options">

            {/* Remember Me Checkbox */}
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember Me
            </label>

            {/* Forgot Password Link */}
            <Link to="/forgot-password" className="forgot-password">
              Forgot Password?
            </Link>

          </div>  

          {/* Submit Button */}
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Signup Link */}
        <div className="text-center">
          Don't have an account? <Link to="/signup" className="link">Sign up here</Link>
        </div>
      </div>
    </div>
  )
}

export default Login
