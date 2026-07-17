import { useEffect, useState } from 'react'
import { getPayments } from '../services/paymentService'
import { getComplaints } from '../services/complaintService'
import { getAnnouncements } from '../services/announcementService'
import { getBookingByUser } from '../services/bookingService'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/shared.css'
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

  const pendingPayments = payments.filter((p) => p.status === 'Pending')
  const openComplaints = complaints.filter((c) => c.status !== 'Resolved')

  return (
    <div className="student-dashboard">
      <div className="student-hero">
        <div>
          <h1>Welcome, {user?.name || 'Student'}</h1>
          <p>Here's an overview of your hostel stay.</p>
        </div>
        <div className="student-hero-actions">
          <Link to="/rooms" className="student-action-btn">Book a Room</Link>
          <Link to="/complaints" className="student-action-btn student-action-btn--secondary">Submit Complaint</Link>
        </div>
      </div>

      <div className="student-stats-grid">
        <div className="student-stat-card">
          <span className="student-stat-icon">🛏️</span>
          <div>
            <p className="student-stat-label">Current Booking</p>
            <p className="student-stat-value">{booking ? `Room ${booking.roomId}` : 'None'}</p>
          </div>
        </div>
        <div className="student-stat-card">
          <span className="student-stat-icon">💳</span>
          <div>
            <p className="student-stat-label">Pending Payments</p>
            <p className="student-stat-value">{pendingPayments.length}</p>
            <p className="student-stat-sub">
              {pendingPayments.reduce((sum, p) => sum + Number(p.amount), 0)} UGX due
            </p>
          </div>
        </div>
        <div className="student-stat-card">
          <span className="student-stat-icon">🛠️</span>
          <div>
            <p className="student-stat-label">Open Complaints</p>
            <p className="student-stat-value">{openComplaints.length}</p>
          </div>
        </div>
      </div>

      <div className="student-sections">
        <div className="student-section">
          <h3>Pending Payments</h3>
          {pendingPayments.length === 0 ? (
            <p className="student-empty">No pending payments. You're all caught up!</p>
          ) : (
            <div className="student-list">
              {pendingPayments.map((p) => (
                <div key={p.id} className="student-list-item">
                  <div>
                    <strong>{p.description}</strong>
                    <p>{p.date}</p>
                  </div>
                  <span className="student-amount">{p.amount} UGX</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="student-section">
          <h3>Your Complaints</h3>
          {complaints.length === 0 ? (
            <p className="student-empty">No complaints submitted yet.</p>
          ) : (
            <div className="student-list">
              {complaints.slice(0, 5).map((c) => (
                <div key={c.id} className="student-list-item">
                  <div>
                    <strong>{c.title}</strong>
                    <p>{c.description}</p>
                  </div>
                  <span className={`student-badge student-badge--${c.status?.toLowerCase().replace(' ', '')}`}>{c.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="student-section">
          <h3>Latest Announcements</h3>
          {announcements.length === 0 ? (
            <p className="student-empty">No announcements yet.</p>
          ) : (
            <div className="student-announcements">
              {announcements.slice(0, 3).map((a) => (
                <div key={a.id} className="student-announcement-card">
                  <h4>{a.title}</h4>
                  <p>{a.message}</p>
                  <small>{a.author} • {a.date}</small>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard
