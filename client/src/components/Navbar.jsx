import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/Navbar.css'
import { useLocation } from 'react-router-dom'

function Navbar({ setIsAuthenticated, isAuthenticated }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup'
  //const hasStoredToken = Boolean(localStorage.getItem('token') || sessionStorage.getItem('token'))
  const isLoggedIn = Boolean(
  localStorage.getItem('token') ||
  sessionStorage.getItem('token')
)
  console.log("isAuthenticated:", isAuthenticated)

console.log(
  "token:",
  localStorage.getItem("token") ||
  sessionStorage.getItem("token")
)
  //const isLoggedIn = isAuthenticated && hasStoredToken

  const handleLogout = () => {
    localStorage.removeItem('token')
    sessionStorage.removeItem('token')
    setIsAuthenticated(false)
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo/Text on the left */}
        <div className="navbar-logo">
          <Link to="/" className="navbar-logo-link">
            <span className="logo-icon">◆</span>
            <span className="logo-text">ProInsights</span>
          </Link>
        </div>

        {/* Buttons on the right */}
        {isLoggedIn ? (
          <div className="navbar-buttons">
            <button onClick={handleLogout} className="nav-btn nav-btn-logout">
              Logout
            </button>
          </div>
        ) : (
          !isAuthPage && (
            <div className="navbar-buttons">
              <Link to="/login" className="nav-btn nav-btn-login">
                Login
              </Link>
              <Link to="/signup" className="nav-btn nav-btn-signup">
                Sign Up
              </Link>
            </div>
          )
        )}
      </div>
    </nav>
  )
}

export default Navbar
