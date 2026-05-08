import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

function DashboardLayout() {
  return (
    <div className="app-shell">
      <div className="dashboard-header">
        <Navbar />
      </div>
      <main className="content-shell">
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout
