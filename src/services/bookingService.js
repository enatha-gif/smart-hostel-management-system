const BOOKINGS_KEY = 'hostel_bookings'

function readBookings() {
  const data = localStorage.getItem(BOOKINGS_KEY)
  return data ? JSON.parse(data) : []
}

function saveBookings(bookings) {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings))
}

export const createBooking = async (bookingData) => {
  const bookings = readBookings()
  const newBooking = { id: `booking_${Date.now()}`, ...bookingData }
  bookings.push(newBooking)
  saveBookings(bookings)
  return newBooking
}

export const getBookingByUser = async (userId) => {
  const bookings = readBookings()
  return bookings.find((booking) => booking.studentId === userId) || null
}
