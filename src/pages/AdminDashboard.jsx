import { useEffect, useState } from 'react'
import { getRooms } from '../services/roomService'
import { getPayments } from '../services/paymentService'
import { getComplaints } from '../services/complaintService'
import { getAnnouncements } from '../services/announcementService'
import './AdminDashboard.css'

function AdminDashboard() {
  const [rooms, setRooms] = useState([])
  const [payments, setPayments] = useState([])
  const [complaints, setComplaints] = useState([])
  const [announcements, setAnnouncements] = useState([])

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
    </div>
  )
}

export default AdminDashboard
