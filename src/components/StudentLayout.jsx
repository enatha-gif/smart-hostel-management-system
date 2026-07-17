import { Outlet } from 'react-router-dom'
import StudentSidebar from './StudentSidebar'
import './DashboardLayout.css'

function StudentLayout() {
  return (
    <div className="dashboard-layout">
      <StudentSidebar />
      <main className="dashboard-main">
        <Outlet />
      </main>
    </div>
  )
}

export default StudentLayout
