import React from 'react'

function ForgotPassword() {
  return (
    <div className="page-container">
      <div className="container">
        <h2>Forgot Password</h2>

        <p>
          Enter your email address and we'll send you a password reset link.
        </p>

        <div className="form-group">
          <input
            type="email"
            placeholder="Enter your email"
          />
        </div>

        <button className="btn-primary">
          Send Reset Link
        </button>
      </div>
    </div>
  )
}

export default ForgotPassword