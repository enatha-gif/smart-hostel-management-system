import { useNavigate } from 'react-router-dom'
import './RoomCard.css'

function RoomCard({ room }) {
  const navigate = useNavigate()
  if (!room) return null

  const isAvailable = Number(room.occupied) < Number(room.capacity)

  return (
    <article className="room-card" onClick={() => navigate(`/rooms/${room.id}`)}>
      <div className="room-card-header">
        <h3>Room {room.number}</h3>
        <span className="room-card-badge">{room.type}</span>
      </div>
      <p>{room.amenities?.join(' • ') || 'Comfort amenities'}</p>
      <div className="room-card-footer">
        <span>{room.price} UGX</span>
        <span>{isAvailable ? 'Available' : 'Booked'}</span>
      </div>
      <button onClick={() => onAction?.(room)}>
        {isAvailable ? 'Book now' : 'View details'}
      </button>
    </article>
  )
}

export default RoomCard