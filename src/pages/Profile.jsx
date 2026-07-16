import { useAuth } from '../context/AuthContext'
import './Profile.css'

function Profile() {
  const { user } = useAuth()

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h2>Profile</h2>
        <p><strong>Name:</strong> {user?.name || 'Student'}</p>
        <p><strong>Email:</strong> {user?.email || 'N/A'}</p>
        <p><strong>Role:</strong> {user?.role || 'student'}</p>
      </div>
    </div>
  )
}

export default Profile
