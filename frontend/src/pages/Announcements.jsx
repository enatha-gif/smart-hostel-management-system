import { useEffect, useState } from 'react'
import { getAnnouncements, createAnnouncement } from '../services/announcementService'
import { useAuth } from '../context/AuthContext'
import '../styles/shared.css'
import './Announcements.css'

function Announcements() {
  const { user } = useAuth()
  const [announcements, setAnnouncements] = useState([])
  const [form, setForm] = useState({ title: '', message: '' })

  useEffect(() => {
    const loadAnnouncements = async () => {
      const data = await getAnnouncements()
      setAnnouncements(data)
    }
    loadAnnouncements()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    await createAnnouncement({
      ...form,
      author: user?.name || 'Admin',
      date: new Date().toISOString().split('T')[0]
    })
    setForm({ title: '', message: '' })
    const data = await getAnnouncements()
    setAnnouncements(data)
  }

  return (
    <div className="page-shell announcements-page">
      <h2>Announcements</h2>
      <form onSubmit={handleSubmit} className="form-row">
        <input className="auth-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" required />
        <input className="auth-input" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Message" required />
        <button className="auth-button" type="submit">Post announcement</button>
      </form>
      <div className="announcements-list">
        {announcements.map((announcement) => (
          <article key={announcement.id} className="announcement-card">
            <h3>{announcement.title}</h3>
            <p>{announcement.message}</p>
            <small>{announcement.author} • {announcement.date}</small>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Announcements
