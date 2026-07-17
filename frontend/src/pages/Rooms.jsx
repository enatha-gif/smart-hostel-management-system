import { useEffect, useState } from 'react'
import RoomCard from '../components/RoomCard'
import { getRooms, createRoom } from '../services/roomService'
import '../styles/shared.css'
import './Rooms.css'

function Rooms() {
  const [rooms, setRooms] = useState([])
  const [form, setForm] = useState({ number: '', type: 'Single', capacity: 1, occupied: 0, price: 0, floor: 1, amenities: '' })

  useEffect(() => {
    const loadRooms = async () => {
      const data = await getRooms()
      setRooms(data)
    }
    loadRooms()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    await createRoom({
      ...form,
      capacity: Number(form.capacity),
      occupied: Number(form.occupied),
      price: Number(form.price),
      floor: Number(form.floor),
      amenities: form.amenities.split(',').map((a) => a.trim()).filter(Boolean)
    })
    setForm({ number: '', type: 'Single', capacity: 1, occupied: 0, price: 0, floor: 1, amenities: '' })
    const data = await getRooms()
    setRooms(data)
  }

  return (
    <div className="page-shell rooms-page">
      <h2>Rooms</h2>
      <form onSubmit={handleSubmit} className="form-row">
        <input className="auth-input" value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} placeholder="Room number" required />
        <select className="auth-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
          <option value="Single">Single</option>
          <option value="Double">Double</option>
          <option value="Triple">Triple</option>
        </select>
        <input className="auth-input" type="number" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} placeholder="Capacity" min="1" required />
        <input className="auth-input" type="number" value={form.occupied} onChange={(e) => setForm({ ...form, occupied: e.target.value })} placeholder="Occupied" min="0" required />
        <input className="auth-input" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="Price" min="0" required />
        <input className="auth-input" type="number" value={form.floor} onChange={(e) => setForm({ ...form, floor: e.target.value })} placeholder="Floor" min="1" required />
        <input className="auth-input" value={form.amenities} onChange={(e) => setForm({ ...form, amenities: e.target.value })} placeholder="Amenities (comma separated)" />
        <button className="auth-button" type="submit">Add room</button>
      </form>
      <div className="card-grid">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </div>
  )
}

export default Rooms