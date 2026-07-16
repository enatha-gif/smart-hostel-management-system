import { NavLink, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Sidebar.css'

function Sidebar() {
  const { user, isAdmin } = useAuth()

  const links = [
    { to: '/', label: 'Overview' },
    { to: '/rooms', label: 'Rooms' },
    { to: '/payments', label: 'Payments' },
    { to: '/complaints', label: 'Complaints' },
    { to: '/announcements', label: 'Announcements' }
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">🏡</div>
        <div>
          <h3>Campus Living</h3>
          <p>Smart hostel portal</p>
        </div>
      </div>

      <div className="sidebar-user-card">
        <p className="sidebar-user-label">Signed in as</p>
        <strong>{user?.name || 'Guest'}</strong>
        <span>{isAdmin ? 'Administrator' : 'Student'}</span>
      </div>

      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <Link to={isAdmin ? '/admin-dashboard' : '/student-dashboard'} className="sidebar-cta">
          Open dashboard
        </Link>
      </div>
    </aside>
  )
}

export default Sidebar
