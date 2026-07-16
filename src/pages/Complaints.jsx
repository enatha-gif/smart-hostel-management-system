import { useEffect, useState } from 'react'
import ComplaintCard from '../components/ComplaintCard'
import { getComplaints, createComplaint } from '../services/complaintService'
import { useAuth } from '../context/AuthContext'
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
  const [type, setType] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    const loadComplaints = async () => {
      const data = await getComplaints()
      setComplaints(data)
    }
    loadComplaints()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!type || !description.trim()) return

    await createComplaint({
      studentId: user?.id || 'guest',
      studentName: user?.name || 'Guest',
      title: type,
      description: description.trim(),
      status: 'Pending',
      priority: 'Medium',
      date: new Date().toISOString().split('T')[0]
    })

    setType('')
    setDescription('')
    const data = await getComplaints()
    setComplaints(data)
  }

  return (
    <div className="complaints-page">
      <h2>Complaints</h2>

      <form className="complaint-form" onSubmit={handleSubmit}>
        <div className="complaint-form-row">
          <label htmlFor="complaint-type">Complaint type</label>
          <select
            id="complaint-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
          >
            <option value="">Select a complaint type</option>
            {COMPLAINT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="complaint-form-row">
          <label htmlFor="complaint-description">Description</label>
          <textarea
            id="complaint-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your issue..."
            required
          />
        </div>

        <button type="submit" className="complaint-submit">Submit complaint</button>
      </form>

      <div className="complaints-grid">
        {complaints.map((complaint) => (
          <ComplaintCard key={complaint.id} complaint={complaint} />
        ))}
      </div>
    </div>
  )
}

export default Complaints
