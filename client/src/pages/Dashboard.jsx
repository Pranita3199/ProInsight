import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUserProfile } from '../services/api'

function Dashboard({ setIsAuthenticated }) {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  // Fetch user profile on component mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token')
        if (!token) {
          navigate('/login')
          return
        }

        // Fetch user profile from API
        const userProfile = await getUserProfile()
        setUser(userProfile.user)
      } catch (error) {
        console.error('Error fetching profile:', error)
        // If token is invalid, redirect to login
        localStorage.removeItem('token')
        setIsAuthenticated(false)
        navigate('/login')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [navigate, setIsAuthenticated])

  // Handle logout
  const handleLogout = () => {
    // Clear token from localStorage
    localStorage.removeItem('token')
    setIsAuthenticated(false)
    setMessage('Logged out successfully!')
    
    // Redirect to login page after 1 second
    setTimeout(() => {
      navigate('/login')
    }, 1000)
  }

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">
          <div className="spinner"></div>
          Loading dashboard...
        </div>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="container">
        <div className="dashboard-header">
          <h2>Welcome, {user?.firstName}!</h2>
          {/* Logout Button 
          <button className="btn-danger" onClick={handleLogout}>
          
            Logout
          </button>
          */}
        </div>

        {message && (
          <div className="alert alert-success">
            {message}
          </div>
        )}

        {/* User Information Section 
        <div className="user-info">
          <h3 style={{ marginBottom: '20px', color: '#667eea' }}>User Information</h3>
          
          <div className="info-row">
            <span className="info-label">First Name:</span>
            <span className="info-value">{user?.firstName}</span>
          </div>

          <div className="info-row">
            <span className="info-label">Last Name:</span>
            <span className="info-value">{user?.lastName}</span>
          </div>

          <div className="info-row">
            <span className="info-label">Email:</span>
            <span className="info-value">{user?.email}</span>
          </div>

          <div className="info-row">
            <span className="info-label">Member Since:</span>
            <span className="info-value">
              {new Date(user?.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
        </div>
        */}

        {/* Additional Features 
        <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '15px', color: '#667eea' }}>Dashboard Features</h3>
          <ul style={{ lineHeight: '1.8', color: '#666' }}>
            <li>✓ Secure JWT authentication</li>
            <li>✓ Password encrypted with bcrypt</li>
            <li>✓ Protected routes and API endpoints</li>
            <li>✓ User profile management</li>
            <li>✓ Responsive design</li>
          </ul>
        </div>
        */}

        {/* Logout Button */}
        {/* <button className="btn-danger" onClick={handleLogout} style={{ marginTop: '20px' }}>
          Logout
        </button> */}
      </div>
    </div>
  )
}

export default Dashboard
