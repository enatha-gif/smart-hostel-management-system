import { useEffect, useState } from 'react'
import { getAnnouncements, createAnnouncement } from '../services/announcementService'
import './Announcements.css'

function Announcements() {
  const [announcements, setAnnouncements] = useState([])

  useEffect(() => {
    const loadAnnouncements = async () => {
      const data = await getAnnouncements()
      setAnnouncements(data)
    }
    loadAnnouncements()
  }, [])

  const addAnnouncement = async () => {
    await createAnnouncement({ title: 'Maintenance Notice', message: 'Water will be off for an hour tomorrow.', author: 'Admin', date: '2026-07-16' })
    const data = await getAnnouncements()
    setAnnouncements(data)
  }

  return (
    <div className="announcements-page">
      <h2>Announcements</h2>
      <button onClick={addAnnouncement} style={{ marginBottom: '1rem' }}>Add sample announcement</button>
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
