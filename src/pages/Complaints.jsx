import { useEffect, useState } from 'react'
import ComplaintCard from '../components/ComplaintCard'
import { getComplaints, createComplaint } from '../services/complaintService'
import './Complaints.css'

function Complaints() {
  const [complaints, setComplaints] = useState([])

  useEffect(() => {
    const loadComplaints = async () => {
      const data = await getComplaints()
      setComplaints(data)
    }
    loadComplaints()
  }, [])

  const addComplaint = async () => {
    await createComplaint({ studentId: 'user_2', studentName: 'John Student', title: 'Water issue', description: 'Water pressure is low.', status: 'Pending', priority: 'High', date: '2026-07-16' })
    const data = await getComplaints()
    setComplaints(data)
  }

  return (
    <div className="complaints-page">
      <h2>Complaints</h2>
      <button onClick={addComplaint} style={{ marginBottom: '1rem' }}>Add sample complaint</button>
      <div className="complaints-grid">
        {complaints.map((complaint) => (
          <ComplaintCard key={complaint.id} complaint={complaint} />
        ))}
      </div>
    </div>
  )
}

export default Complaints
