import { Outlet } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'
import './DashboardLayout.css'

function AdminLayout() {
  return (
    <div className="dashboard-layout">
      <AdminSidebar />
      <main className="dashboard-main">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
