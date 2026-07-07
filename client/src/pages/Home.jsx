import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  // Check if user is already authenticated
  React.useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      navigate('/dashboard')
    }
  }, [navigate])

  return (
    <div className="page-container">
      <div className="container">
        <h1>ProInsights</h1>
        <p>
          Welcome to our secure authentication system. 
          Create an account or sign in to access your personal dashboard.
        </p>

       {/*  <div className="button-group">
          <button className="btn-primary" onClick={() => navigate('/signup')}>
            Sign Up
          </button>
          <button className="btn-secondary" onClick={() => navigate('/login')}>
            Login
          </button>
          
        </div>
        */}
      </div>
    </div>
  )
}

export default Home
