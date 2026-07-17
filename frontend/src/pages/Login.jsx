import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginUser } from '../services/authService'
import { useAuth } from '../context/AuthContext'
import '../styles/shared.css'
import './Login.css'

function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    const user = await loginUser(form.email, form.password)
    if (!user) {
      setMessage('Invalid credentials')
      setLoading(false)
      return
    }
    login(user)
    navigate(user.role === 'admin' ? '/admin-dashboard' : '/student-dashboard')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-logo">🏨</span>
          <h2>Welcome back</h2>
          <p>Log in to continue managing your hostel experience.</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="auth-label">
            <span>Email</span>
            <input className="auth-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required />
          </label>
          <label className="auth-label">
            <span>Password</span>
            <input className="auth-input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Enter your password" required />
          </label>
          <button className="auth-button" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>
        {message && <p className="auth-message">{message}</p>}
        <p className="auth-footer">
          Don't have an account? <Link to="/register" className="auth-link">Create account</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
