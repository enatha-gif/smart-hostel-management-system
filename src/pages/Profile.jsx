import { useAuth } from '../context/AuthContext'

function Profile() {
  const { user } = useAuth()

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ background: 'white', borderRadius: '20px', padding: '1.5rem', boxShadow: '0 14px 40px rgba(15, 23, 42, 0.08)' }}>
        <h2>Profile</h2>
        <p><strong>Name:</strong> {user?.name || 'Student'}</p>
        <p><strong>Email:</strong> {user?.email || 'N/A'}</p>
        <p><strong>Role:</strong> {user?.role || 'student'}</p>
      </div>
    </div>
  )
}

export default Profile
