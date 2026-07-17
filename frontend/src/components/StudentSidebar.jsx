import { NavLink, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Sidebar.css'

function StudentSidebar() {
  const { user } = useAuth()

  const links = [
    { to: '/student-dashboard', label: 'Dashboard', icon: '📊' },
    { to: '/rooms', label: 'Rooms', icon: '🛏️' },
    { to: '/payments', label: 'Payments', icon: '💳' },
    { to: '/complaints', label: 'Complaints', icon: '🛠️' },
    { to: '/announcements', label: 'Announcements', icon: '📣' },
    { to: '/profile', label: 'Profile', icon: '👤' }
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">🏡</div>
        <div>
          <h3>Student Portal</h3>
          <p>Your hostel space</p>
        </div>
      </div>

      <div className="sidebar-user-card">
        <div className="sidebar-avatar">
          {user?.name?.charAt(0)?.toUpperCase() || 'S'}
        </div>
        <div>
          <p className="sidebar-user-label">Signed in as</p>
          <strong>{user?.name || 'Student'}</strong>
          <span className="sidebar-role">Student</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <span className="sidebar-link-icon">{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <Link to="/" className="sidebar-cta">
          Back to home
        </Link>
      </div>
    </aside>
  )
}

export default StudentSidebar
