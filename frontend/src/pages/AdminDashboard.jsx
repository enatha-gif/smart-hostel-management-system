import { useEffect, useState } from 'react'
import { getRooms, createRoom, deleteRoom } from '../services/roomService'
import { getPayments } from '../services/paymentService'
import { getComplaints } from '../services/complaintService'
import { getAnnouncements } from '../services/announcementService'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/shared.css'
import './AdminDashboard.css'

function AdminDashboard() {
  const { user, isAdmin } = useAuth()
  const [rooms, setRooms] = useState([])
  const [payments, setPayments] = useState([])
  const [complaints, setComplaints] = useState([])
  const [announcements, setAnnouncements] = useState([])

  const [form, setForm] = useState({
    number: '',
    type: 'Single',
    capacity: 1,
    occupied: 0,
    price: '',
    floor: 1,
    amenities: ''
  })

  useEffect(() => {
    const loadData = async () => {
      const [roomsData, paymentsData, complaintsData, announcementsData] = await Promise.all([
        getRooms(),
        getPayments(),
        getComplaints(),
        getAnnouncements()
      ])
      setRooms(roomsData)
      setPayments(paymentsData)
      setComplaints(complaintsData)
      setAnnouncements(announcementsData)
    }
    loadData()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isAdmin) return

    const amenities = form.amenities
      .split(',')
      .map((a) => a.trim())
      .filter(Boolean)

    await createRoom({
      number: form.number.trim(),
      type: form.type,
      capacity: Number(form.capacity),
      occupied: Number(form.occupied),
      price: Number(form.price),
      floor: Number(form.floor),
      amenities
    })

    setForm({
      number: '',
      type: 'Single',
      capacity: 1,
      occupied: 0,
      price: '',
      floor: 1,
      amenities: ''
    })

    const data = await getRooms()
    setRooms(data)
  }

  const handleDelete = async (id) => {
    if (!isAdmin) return
    await deleteRoom(id)
    const data = await getRooms()
    setRooms(data)
  }

  const totalRooms = rooms.length
  const occupiedRooms = rooms.filter((r) => Number(r.occupied) >= Number(r.capacity)).length
  const pendingPayments = payments.filter((p) => p.status === 'Pending').length
  const pendingComplaints = complaints.filter((c) => c.status !== 'Resolved').length

  return (
    <div className="admin-dashboard">
      <div className="admin-hero">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome back, {user?.name || 'Admin'}. Here's what's happening today.</p>
        </div>
        <div className="admin-hero-actions">
          <Link to="/announcements" className="admin-action-btn">New Announcement</Link>
          <Link to="/rooms" className="admin-action-btn admin-action-btn--secondary">Manage Rooms</Link>
        </div>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card admin-stat-card--rooms">
          <span className="admin-stat-icon">🛏️</span>
          <div>
            <p className="admin-stat-label">Total Rooms</p>
            <p className="admin-stat-value">{totalRooms}</p>
            <p className="admin-stat-sub">{occupiedRooms} fully occupied</p>
          </div>
        </div>
        <div className="admin-stat-card admin-stat-card--payments">
          <span className="admin-stat-icon">💳</span>
          <div>
            <p className="admin-stat-label">Payments</p>
            <p className="admin-stat-value">{payments.length}</p>
            <p className="admin-stat-sub">{pendingPayments} pending</p>
          </div>
        </div>
        <div className="admin-stat-card admin-stat-card--complaints">
          <span className="admin-stat-icon">🛠️</span>
          <div>
            <p className="admin-stat-label">Complaints</p>
            <p className="admin-stat-value">{complaints.length}</p>
            <p className="admin-stat-sub">{pendingComplaints} unresolved</p>
          </div>
        </div>
        <div className="admin-stat-card admin-stat-card--announcements">
          <span className="admin-stat-icon">📣</span>
          <div>
            <p className="admin-stat-label">Announcements</p>
            <p className="admin-stat-value">{announcements.length}</p>
            <p className="admin-stat-sub">{announcements.filter((a) => a.date === new Date().toISOString().split('T')[0]).length} today</p>
          </div>
        </div>
      </div>

      <div className="admin-sections">
        <div className="admin-section">
          <div className="admin-section-header">
            <h3>Recent Complaints</h3>
            <Link to="/complaints" className="admin-section-link">View all</Link>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Student</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {complaints.slice(0, 5).map((c) => (
                  <tr key={c.id}>
                    <td>{c.title}</td>
                    <td>{c.studentName}</td>
                    <td><span className={`admin-badge admin-badge--${c.priority?.toLowerCase()}`}>{c.priority}</span></td>
                    <td>{c.status}</td>
                    <td>{c.date}</td>
                  </tr>
                ))}
                {complaints.length === 0 && (
                  <tr><td colSpan="5" className="admin-empty">No complaints yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-section">
          <div className="admin-section-header">
            <h3>Recent Payments</h3>
            <Link to="/payments" className="admin-section-link">View all</Link>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Student</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {payments.slice(0, 5).map((p) => (
                  <tr key={p.id}>
                    <td>{p.description}</td>
                    <td>{p.studentName}</td>
                    <td>{p.amount} UGX</td>
                    <td><span className={`admin-badge admin-badge--${p.status?.toLowerCase()}`}>{p.status}</span></td>
                    <td>{p.date}</td>
                  </tr>
                ))}
                {payments.length === 0 && (
                  <tr><td colSpan="5" className="admin-empty">No payments yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-section">
          <div className="admin-section-header">
            <h3>Room Occupancy</h3>
            <Link to="/rooms" className="admin-section-link">Manage rooms</Link>
          </div>
          <div className="admin-occupancy-grid">
            {rooms.slice(0, 6).map((room) => {
              const isFull = Number(room.occupied) >= Number(room.capacity)
              return (
                <div key={room.id} className={`admin-room-card ${isFull ? 'admin-room-card--full' : ''}`}>
                  <strong>Room {room.number}</strong>
                  <span>{room.type}</span>
                  <div className="admin-room-bar">
                    <div className="admin-room-fill" style={{ width: `${(Number(room.occupied) / Number(room.capacity)) * 100}%` }} />
                  </div>
                  <small>{room.occupied}/{room.capacity} occupied</small>
                </div>
              )
            })}
            {rooms.length === 0 && <p className="admin-empty">No rooms configured</p>}
          </div>
        </div>
      </div>

      {isAdmin && (
        <section className="admin-room-form-section">
          <h3>Add new room</h3>
          <form className="admin-room-form" onSubmit={handleSubmit}>
            <div className="admin-room-form-grid">
              <div className="admin-room-form-row">
                <label htmlFor="room-number">Room number</label>
                <input
                  id="room-number"
                  value={form.number}
                  onChange={(e) => setForm({ ...form, number: e.target.value })}
                  required
                />
              </div>

              <div className="admin-room-form-row">
                <label htmlFor="room-type">Type</label>
                <select
                  id="room-type"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option value="Single">Single</option>
                  <option value="Double">Double</option>
                  <option value="Triple">Triple</option>
                  <option value="Quad">Quad</option>
                </select>
              </div>

              <div className="admin-room-form-row">
                <label htmlFor="room-price">Price (RWF)</label>
                <input
                  id="room-price"
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  required
                />
              </div>

              <div className="admin-room-form-row">
                <label htmlFor="room-floor">Floor</label>
                <input
                  id="room-floor"
                  type="number"
                  value={form.floor}
                  onChange={(e) => setForm({ ...form, floor: e.target.value })}
                  required
                />
              </div>

              <div className="admin-room-form-row">
                <label htmlFor="room-capacity">Capacity</label>
                <input
                  id="room-capacity"
                  type="number"
                  value={form.capacity}
                  onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                  required
                />
              </div>

              <div className="admin-room-form-row">
                <label htmlFor="room-occupied">Occupied</label>
                <input
                  id="room-occupied"
                  type="number"
                  value={form.occupied}
                  onChange={(e) => setForm({ ...form, occupied: e.target.value })}
                  required
                />
              </div>

              <div className="admin-room-form-row admin-room-form-row-full">
                <label htmlFor="room-amenities">Amenities (comma-separated)</label>
                <input
                  id="room-amenities"
                  value={form.amenities}
                  onChange={(e) => setForm({ ...form, amenities: e.target.value })}
                  placeholder="Wi-Fi, Study Desk, Private Bathroom"
                />
              </div>
            </div>

            <button type="submit" className="admin-room-submit">Add room</button>
          </form>
        </section>
      )}

      {isAdmin && (
        <section className="admin-rooms-list-section">
          <h3>Existing rooms</h3>
          <div className="admin-rooms-list">
            {rooms.map((room) => (
              <div key={room.id} className="admin-room-item">
                <div>
                  <strong>Room {room.number}</strong>
                  <span className="admin-room-meta">{room.type} • Floor {room.floor} • {room.price} RWF</span>
                </div>
                <button className="admin-room-delete" onClick={() => handleDelete(room.id)}>Delete</button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default AdminDashboard
