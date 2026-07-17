const ROOMS_KEY = 'hostel_rooms'

function readRooms() {
  const data = localStorage.getItem(ROOMS_KEY)
  if (data) return JSON.parse(data)

  const defaults = [
    { id: 'room_1', number: '101', type: 'Single', capacity: 1, occupied: 1, price: 15000, floor: 1, amenities: ['Wi-Fi', 'Private Bathroom'] },
    { id: 'room_2', number: '102', type: 'Double', capacity: 2, occupied: 1, price: 12000, floor: 1, amenities: ['Wi-Fi', 'Study Desk'] },
    { id: 'room_3', number: '103', type: 'Double', capacity: 2, occupied: 2, price: 12000, floor: 2, amenities: ['Wi-Fi', 'Shared Kitchen'] }
  ]
  localStorage.setItem(ROOMS_KEY, JSON.stringify(defaults))
  return defaults
}

function saveRooms(rooms) {
  localStorage.setItem(ROOMS_KEY, JSON.stringify(rooms))
}

export const getRooms = async () => readRooms()

export const createRoom = async (roomData) => {
  const rooms = readRooms()
  const newRoom = { id: `room_${Date.now()}`, ...roomData }
  rooms.push(newRoom)
  saveRooms(rooms)
  return newRoom
}

export const updateRoom = async (id, updates) => {
  const rooms = readRooms()
  const index = rooms.findIndex((room) => room.id === id)
  if (index === -1) return null
  rooms[index] = { ...rooms[index], ...updates }
  saveRooms(rooms)
  return rooms[index]
}

export const deleteRoom = async (id) => {
  const rooms = readRooms().filter((room) => room.id !== id)
  saveRooms(rooms)
  return true
}
