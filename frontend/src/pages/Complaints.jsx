import { useEffect, useState } from 'react'
import ComplaintCard from '../components/ComplaintCard'
import { getComplaints, createComplaint } from '../services/complaintService'
import { useAuth } from '../context/AuthContext'
import '../styles/shared.css'
import './Complaints.css'

const COMPLAINT_TYPES = [
  'Plumbing',
  'Electrical',
  'Cleaning',
  'Wi-Fi / Internet',
  'Security',
  'Furniture',
  'Appliances',
  'Noise',
  'Other'
]

function Complaints() {
  const { user } = useAuth()
  const [complaints, setComplaints] = useState([])
  const [form, setForm] = useState({ title: '', description: '', priority: 'Medium' })

  useEffect(() => {
    const loadComplaints = async () => {
      const data = await getComplaints()
      setComplaints(data)
    }
    loadComplaints()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    await createComplaint({
      studentId: user?.id || 'guest',
      studentName: user?.name || 'Guest',
      ...form,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    })
    setForm({ title: '', description: '', priority: 'Medium' })
    const data = await getComplaints()
    setComplaints(data)
  }

  return (
    <div className="page-shell complaints-page">
      <h2>Complaints</h2>
      <form onSubmit={handleSubmit} className="form-row">
        <input className="auth-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" required />
        <input className="auth-input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" required />
        <select className="auth-input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <button className="auth-button" type="submit">Submit complaint</button>
      </form>
      <div className="card-grid">
        {complaints.map((complaint) => (
          <ComplaintCard key={complaint.id} complaint={complaint} />
        ))}
      </div>
    </div>
  )
}

export default Complaints