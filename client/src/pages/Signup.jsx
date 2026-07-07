import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerUser } from '../services/api'

function Signup({ setIsAuthenticated }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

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
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!formData.password) newErrors.password = 'Password is required'
    if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm password is required'

    // Email validation
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    // Password length validation
    if (formData.password && formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }

    // Password match validation
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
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

    // try {
    //   // Call signup API
    //   const response = await registerUser({
    //     firstName: formData.firstName,
    //     lastName: formData.lastName,
    //     email: formData.email,
    //     password: formData.password,
    //     confirmPassword: formData.confirmPassword,
    //   })

    //   // Save token to localStorage
    //   localStorage.setItem('token', response.token)
    //   setIsAuthenticated(true)

    //   // Show success message and redirect
    //   setMessage('Registration successful! Redirecting to dashboard...')
    //   setTimeout(() => {
    //     navigate('/dashboard')
    //   }, 2000)
    // } catch (error) {
    //   // Handle error
    //   setMessage(error.response?.data?.message || 'Error during registration. Please try again.')
    // } finally {
    //   setLoading(false)
    // }
    try {
  const response = await registerUser({
    firstName: formData.firstName,
    lastName: formData.lastName,
    email: formData.email,
    password: formData.password,
    confirmPassword: formData.confirmPassword,
  })

  localStorage.setItem('token', response.token)
  setIsAuthenticated(true)

  setMessage('Registration successful! Redirecting to dashboard...')
  
  setTimeout(() => {
    navigate('/dashboard')
  }, 2000)

} catch (error) {

  console.log("Full Error:", error)
  console.log("Response:", error.response)
  console.log("Response Data:", error.response?.data)

  setMessage(
    error.response?.data?.message ||
    error.message ||
    "Error during registration. Please try again."
  )

} finally {
  setLoading(false)
}
  }

  return (
    <div className="page-container">
      <div className="container">
        <h2>Sign Up</h2>

        {message && (
          <div className={`alert ${message.includes('successful') ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* First Name Input */}
          <div className="form-group">
            <label htmlFor="firstName">First Name *</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="John"
            />
            {errors.firstName && <p style={{ color: 'red', fontSize: '0.85rem', marginTop: '5px' }}>{errors.firstName}</p>}
          </div>

          {/* Last Name Input */}
          <div className="form-group">
            <label htmlFor="lastName">Last Name *</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Doe"
            />
            {errors.lastName && <p style={{ color: 'red', fontSize: '0.85rem', marginTop: '5px' }}>{errors.lastName}</p>}
          </div>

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
              placeholder="At least 8 characters"
            />
            {errors.password && <p style={{ color: 'red', fontSize: '0.85rem', marginTop: '5px' }}>{errors.password}</p>}
          </div>

          {/* Confirm Password Input */}
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password *</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
            />
            {errors.confirmPassword && <p style={{ color: 'red', fontSize: '0.85rem', marginTop: '5px' }}>{errors.confirmPassword}</p>}
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {/* Login Link */}
        <div className="text-center">
          Already have an account? <Link to="/login" className="link">Login here</Link>
        </div>
      </div>
    </div>
  )
}

export default Signup
