import { useEffect, useState } from 'react'
import RoomCard from '../components/RoomCard'
import { getRooms, createRoom } from '../services/roomService'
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

  const addSampleRoom = async () => {
    await createRoom({ number: '104', type: 'Triple', capacity: 3, occupied: 1, price: 10000, floor: 2, amenities: ['Wi-Fi', 'Balcony'] })
    const data = await getRooms()
    setRooms(data)
  }

  return (
    <div className="rooms-page">
      <h2>Rooms</h2>
      <button onClick={addSampleRoom} style={{ marginBottom: '1rem' }}>Add sample room</button>
      <div className="rooms-grid">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} onAction={() => {}} />
        ))}
      </div>
    </div>
  )
}

export default Rooms
