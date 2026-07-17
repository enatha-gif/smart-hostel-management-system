import { Routes, Route, Navigate } from 'react-router-dom'
import Home from '../pages/Home'
import Rooms from '../pages/Rooms'
import RoomDetail from '../pages/RoomDetail'
import Payments from '../pages/Payments'
import Complaints from '../pages/Complaints'
import Announcements from '../pages/Announcements'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Profile from '../pages/Profile'
import StudentDashboard from '../pages/StudentDashboard'
import AdminDashboard from '../pages/AdminDashboard'
import ProtectedRoute from '../components/ProtectedRoute'
import AdminLayout from '../components/AdminLayout'
import StudentLayout from '../components/StudentLayout'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/rooms" element={<Rooms />} />
      <Route path="/rooms/:id" element={<RoomDetail />} />
      <Route path="/payments" element={<Payments />} />
      <Route path="/complaints" element={<Complaints />} />
      <Route path="/announcements" element={<Announcements />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/student-dashboard" element={<ProtectedRoute><StudentLayout /></ProtectedRoute>}>
        <Route index element={<StudentDashboard />} />
      </Route>
      <Route path="/admin-dashboard" element={<ProtectedRoute requireAdmin><AdminLayout /></ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
