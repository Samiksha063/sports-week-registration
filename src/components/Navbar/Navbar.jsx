import { NavLink } from 'react-router'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/">Registration</NavLink>
      <NavLink to="/records">Records</NavLink>
      <NavLink to="/teams">Teams</NavLink>
    </nav>
  )
}

