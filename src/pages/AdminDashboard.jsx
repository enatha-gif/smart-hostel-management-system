import { useEffect, useState } from 'react'
import { getRooms, createRoom, deleteRoom } from '../services/roomService'
import { getPayments } from '../services/paymentService'
import { getComplaints } from '../services/complaintService'
import { getAnnouncements } from '../services/announcementService'
import { useAuth } from '../context/AuthContext'
import './AdminDashboard.css'

function AdminDashboard() {
  const { isAdmin } = useAuth()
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

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      <div className="admin-dashboard-grid">
        <div className="admin-dashboard-card">
          <h3>Rooms</h3>
          <p>{rooms.length}</p>
        </div>
        <div className="admin-dashboard-card">
          <h3>Payments</h3>
          <p>{payments.length}</p>
        </div>
        <div className="admin-dashboard-card">
          <h3>Complaints</h3>
          <p>{complaints.length}</p>
        </div>
        <div className="admin-dashboard-card">
          <h3>Announcements</h3>
          <p>{announcements.length}</p>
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
