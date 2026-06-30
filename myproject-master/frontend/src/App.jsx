import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'

// Pages
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import JobDetails from './pages/JobDetails'
import JobSeekerDashboard from './pages/JobSeekerDashboard'
import EmployerDashboard from './pages/EmployerDashboard'
import AdminDashboard from './pages/AdminDashboard'
import ProfilePage from './pages/ProfilePage'

// Components
import Navbar from './components/Navbar'

function App() {
  const { token, user } = useAuthStore()

  const ProtectedRoute = ({ element, requiredRole }) => {
    if (!token) return <Navigate to="/login" />
    if (requiredRole && user?.role !== requiredRole) {
      return <Navigate to="/" />
    }
    return element
  }

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={token ? <Navigate to="/" /> : <Login />} />
        <Route path="/register" element={token ? <Navigate to="/" /> : <Register />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route 
          path="/dashboard/seeker" 
          element={<ProtectedRoute element={<JobSeekerDashboard />} requiredRole="job_seeker" />} 
        />
        <Route 
          path="/dashboard/employer" 
          element={<ProtectedRoute element={<EmployerDashboard />} requiredRole="employer" />} 
        />
        <Route 
          path="/dashboard/admin" 
          element={<ProtectedRoute element={<AdminDashboard />} requiredRole="admin" />} 
        />
        <Route 
          path="/profile" 
          element={<ProtectedRoute element={<ProfilePage />} />} 
        />
      </Routes>
    </Router>
  )
}

export default App
