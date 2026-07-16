import { useEffect, useState } from 'react'
import { getPayments } from '../services/paymentService'
import { getComplaints } from '../services/complaintService'
import { getAnnouncements } from '../services/announcementService'
import { getBookingByUser } from '../services/bookingService'
import { useAuth } from '../context/AuthContext'
import './StudentDashboard.css'

function StudentDashboard() {
  const { user } = useAuth()
  const [payments, setPayments] = useState([])
  const [complaints, setComplaints] = useState([])
  const [announcements, setAnnouncements] = useState([])
  const [booking, setBooking] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      const [paymentsData, complaintsData, announcementsData, bookingData] = await Promise.all([
        getPayments(),
        getComplaints(),
        getAnnouncements(),
        getBookingByUser(user?.id)
      ])
      setPayments(paymentsData)
      setComplaints(complaintsData)
      setAnnouncements(announcementsData)
      setBooking(bookingData)
    }
    if (user) loadData()
  }, [user])

  return (
    <div className="student-dashboard">
      <section className="student-dashboard-hero">
        <h2>Student Dashboard</h2>
        <p>Welcome, {user?.name || 'Student'}</p>
      </section>

      <div className="student-dashboard-grid">
        <div className="student-dashboard-card">
          <h3>Current booking</h3>
          <p>{booking ? `Room ${booking.roomId}` : 'No booking yet'}</p>
        </div>
        <div className="student-dashboard-card">
          <h3>Pending payments</h3>
          <p>{payments.filter((payment) => payment.status === 'Pending').length}</p>
        </div>
        <div className="student-dashboard-card">
          <h3>Open complaints</h3>
          <p>{complaints.filter((complaint) => complaint.status !== 'Resolved').length}</p>
        </div>
      </div>

      <div className="student-dashboard-card" style={{ marginTop: '1rem' }}>
        <h3>Latest announcements</h3>
        <ul>
          {announcements.map((announcement) => <li key={announcement.id}>{announcement.title}</li>)}
        </ul>
      </div>
    </div>
  )
}

export default StudentDashboard
