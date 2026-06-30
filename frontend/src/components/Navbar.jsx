import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import '../styles/navbar.css'
import logo from '../assets/logo.jpeg'

function Navbar() {
  const navigate = useNavigate()
  const { token, user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo" style={{ display: 'flex', alignItems: 'center',gap:'10px' ,height:'50px'}}>
          <img src={logo} alt="JOBWAVE logo" style={{ height: '60px' ,width:'75px' }} />
          <span style={{ fontSize: '32px', fontWeight: 'bold', color: '#fff' }}>JOBWAVE</span>
        </div>
        <ul className="navbar-menu">
          <li><Link to="/">Home</Link></li>
          
          {token ? (
            <>
              {user?.role === 'job_seeker' && (
                <li><Link to="/dashboard/seeker">Dashboard</Link></li>
              )}
              {user?.role === 'employer' && (
                <li><Link to="/dashboard/employer">Dashboard</Link></li>
              )}
              {user?.role === 'admin' && (
                <li><Link to="/dashboard/admin">Admin</Link></li>
              )}
              
              <li><Link to="/profile">Profile</Link></li>
              <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
