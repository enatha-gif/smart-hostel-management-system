import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getRooms } from '../services/roomService'
import './RoomDetail.css'

function RoomDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [room, setRoom] = useState(null)

  useEffect(() => {
    const loadRoom = async () => {
      const rooms = await getRooms()
      const found = rooms.find((r) => r.id === id)
      setRoom(found || null)
    }
    loadRoom()
  }, [id])

  if (!room) {
    return (
      <div className="room-detail-page">
        <p>Room not found.</p>
        <button onClick={() => navigate('/rooms')}>Back to rooms</button>
      </div>
    )
  }

  const isAvailable = Number(room.occupied) < Number(room.capacity)

  return (
    <div className="room-detail-page">
      <button className="room-detail-back" onClick={() => navigate('/rooms')}>← Back to rooms</button>

      <div className="room-detail-card">
        <div className="room-detail-header">
          <div>
            <h2>Room {room.number}</h2>
            <span className="room-detail-type">{room.type}</span>
          </div>
          <span className={`room-detail-status ${isAvailable ? 'available' : 'booked'}`}>
            {isAvailable ? 'Available' : 'Booked'}
          </span>
        </div>

        <div className="room-detail-body">
          <div className="room-detail-info">
            <div className="room-detail-item">
              <span className="room-detail-label">Price</span>
              <span className="room-detail-value">{room.price} RWF</span>
            </div>
            <div className="room-detail-item">
              <span className="room-detail-label">Floor</span>
              <span className="room-detail-value">{room.floor}</span>
            </div>
            <div className="room-detail-item">
              <span className="room-detail-label">Capacity</span>
              <span className="room-detail-value">{room.capacity}</span>
            </div>
            <div className="room-detail-item">
              <span className="room-detail-label">Occupied</span>
              <span className="room-detail-value">{room.occupied}</span>
            </div>
          </div>

          <div className="room-detail-amenities">
            <h3>Amenities</h3>
            <div className="room-detail-amenities-list">
              {(room.amenities || []).map((amenity) => (
                <span key={amenity} className="room-detail-amenity">{amenity}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RoomDetail
