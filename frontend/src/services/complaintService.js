const COMPLAINTS_KEY = 'hostel_complaints'

function readComplaints() {
  const data = localStorage.getItem(COMPLAINTS_KEY)
  if (data) return JSON.parse(data)

  const defaults = [
    { id: 'comp_1', studentId: 'user_2', studentName: 'John Student', title: 'Leaky faucet', description: 'The bathroom faucet in room 101 is leaking.', status: 'Pending', priority: 'Medium', date: '2026-07-10' },
    { id: 'comp_2', studentId: 'user_2', studentName: 'John Student', title: 'Broken window lock', description: 'Window lock in room 101 is broken.', status: 'In Progress', priority: 'High', date: '2026-07-12' }
  ]
  localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(defaults))
  return defaults
}

function saveComplaints(complaints) {
  localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(complaints))
}

export const getComplaints = async () => readComplaints()

export const createComplaint = async (complaintData) => {
  const complaints = readComplaints()
  const newComplaint = { id: `comp_${Date.now()}`, ...complaintData }
  complaints.push(newComplaint)
  saveComplaints(complaints)
  return newComplaint
}

export const updateComplaint = async (id, updates) => {
  const complaints = readComplaints()
  const index = complaints.findIndex((complaint) => complaint.id === id)
  if (index === -1) return null
  complaints[index] = { ...complaints[index], ...updates }
  saveComplaints(complaints)
  return complaints[index]
}
