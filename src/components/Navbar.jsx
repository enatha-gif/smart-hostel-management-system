import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

function Navbar() {
  const { user, logout, isAdmin } = useAuth()

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">🏠 Smart Hostel</Link>
      <div className="navbar-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/rooms">Rooms</NavLink>
        <NavLink to="/payments">Payments</NavLink>
        <NavLink to="/complaints">Complaints</NavLink>
        <NavLink to="/announcements">Announcements</NavLink>
      </div>
      <div className="navbar-actions">
        {user ? (
          <>
            <Link to={isAdmin ? '/admin-dashboard' : '/student-dashboard'} className="nav-btn">
              Dashboard
            </Link>
            <button onClick={logout} className="nav-btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-btn">Login</Link>
            <Link to="/register" className="nav-btn nav-btn-primary">Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
