import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../services/authService'
import { useAuth } from '../context/AuthContext'
import './Login.css'

function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [message, setMessage] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const user = await loginUser(form.email, form.password)
    if (!user) {
      setMessage('Invalid credentials')
      return
    }
    login(user)
    navigate(user.role === 'admin' ? '/admin-dashboard' : '/student-dashboard')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Welcome back</h2>
        <p>Log in to continue managing your hostel experience.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input className="auth-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" />
          <input className="auth-input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Password" />
          <button className="auth-button" type="submit">Login</button>
        </form>
        {message && <p className="auth-message">{message}</p>}
      </div>
    </div>
  )
}

export default Login
