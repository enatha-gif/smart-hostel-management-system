import { useEffect, useState } from 'react'
import RoomCard from '../components/RoomCard'
import { getRooms } from '../services/roomService'
import './Rooms.css'

function Rooms() {
  const [rooms, setRooms] = useState([])

  useEffect(() => {
    const loadRooms = async () => {
      const data = await getRooms()
      setRooms(data)
    }
    loadRooms()
  }, [])

  return (
    <div className="rooms-page">
      <h2>Rooms</h2>
      <div className="rooms-grid">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </div>
  )
}

export default Rooms
