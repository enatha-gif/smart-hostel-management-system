const ANNOUNCEMENTS_KEY = 'hostel_announcements'

function readAnnouncements() {
  const data = localStorage.getItem(ANNOUNCEMENTS_KEY)
  if (data) return JSON.parse(data)

  const defaults = [
    { id: 'ann_1', title: 'Welcome Back', message: 'Welcome to the hostel for the new semester.', author: 'Admin', date: '2026-07-01' },
    { id: 'ann_2', title: 'Payment Reminder', message: 'Please complete your monthly fee before the 5th.', author: 'Admin', date: '2026-07-10' }
  ]
  localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(defaults))
  return defaults
}

function saveAnnouncements(announcements) {
  localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(announcements))
}

export const getAnnouncements = async () => readAnnouncements()

export const createAnnouncement = async (announcementData) => {
  const announcements = readAnnouncements()
  const newAnnouncement = { id: `ann_${Date.now()}`, ...announcementData }
  announcements.push(newAnnouncement)
  saveAnnouncements(announcements)
  return newAnnouncement
}

export const deleteAnnouncement = async (id) => {
  const announcements = readAnnouncements().filter((announcement) => announcement.id !== id)
  saveAnnouncements(announcements)
  return true
}
