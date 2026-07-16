import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'

function Layout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
