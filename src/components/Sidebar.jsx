import { NavLink } from 'react-router-dom'

function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="brand">CYBER CREW</p>
      <p className="brand-subtitle">Defense Operations</p>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/create">Recruit</NavLink>
        <NavLink to="/crewmates">Crewmates</NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar
