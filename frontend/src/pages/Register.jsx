import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '../services/authService'
import { useAuth } from '../context/AuthContext'
import '../styles/shared.css'

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' })
  const [message, setMessage] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const result = await registerUser(form)
    if (result.error) {
      setMessage(result.error)
      return
    }
    login(result)
    navigate('/student-dashboard')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create account</h2>
        <p>Set up your student profile and join the hostel portal.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input className="auth-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
          <input className="auth-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" />
          <input className="auth-input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Password" />
          <button className="auth-button" type="submit">Create account</button>
        </form>
        {message && <p className="auth-message">{message}</p>}
      </div>
    </div>
  )
}

export default Register
