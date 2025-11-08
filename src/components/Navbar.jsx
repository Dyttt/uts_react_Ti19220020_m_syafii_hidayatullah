import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Urban Task Manager</h2>
      <ul>
        <li><Link to="/">Beranda</Link></li>
        <li><Link to="/about">Tentang</Link></li>
      </ul>
    </nav>
  )
}
