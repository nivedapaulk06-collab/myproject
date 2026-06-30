import React, { useState, useEffect } from 'react'
import { useAuthStore } from '../store/authStore'
import API from '../utils/api'
import '../styles/pages.css'

function JobSeekerDashboard() {
  const user = useAuthStore((state) => state.user)
  const [applications, setApplications] = useState([])
  const [savedJobs, setSavedJobs] = useState([])
  const [activeTab, setActiveTab] = useState('applications')
  
  

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [appRes, savedRes, profileRes] = await Promise.all([
        API.get(`/applications/seeker/${user.id}`),
        API.get(`/applications/saved/${user.id}`),
        API.get(`/users/${user.id}`)
      ])
      setApplications(appRes.data)
      setSavedJobs(savedRes.data)
     
    } catch (error) {
      console.error('Failed to fetch data:', error)
    }
  }

  
  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <h1>Job Seeker Dashboard</h1>
        
        <div className="dashboard-tabs">
          <button 
            className={activeTab === 'applications' ? 'active' : ''} 
            onClick={() => setActiveTab('applications')}
          >
            Applications
          </button>
          <button 
            className={activeTab === 'saved' ? 'active' : ''} 
            onClick={() => setActiveTab('saved')}
          >
            Saved Jobs
          </button>
        </div>

        {activeTab === 'applications' && (
          <div className="tab-content">
            <h2>My Applications</h2>
            {applications.length > 0 ? (
              <table className="applications-table">
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Company</th>
                    <th>Status</th>
                    <th>Date Applied</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app) => (
                    <tr key={app._id}>
                      <td>{app.jobId.title}</td>
                      <td>{app.jobId.companyName}</td>
                      <td><span className={`status ${app.status}`}>{app.status}</span></td>
                      <td>{new Date(app.appliedDate).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No applications yet</p>
            )}
          </div>
        )}

        {activeTab === 'saved' && (
          <div className="tab-content">
            <h2>Saved Jobs</h2>
            {savedJobs.length > 0 ? (
              <div className="saved-jobs-grid">
                {savedJobs.map((saved) => (
                  <div key={saved._id} className="job-card">
                    <h3>{saved.jobId.title}</h3>
                    <p>{saved.jobId.companyName}</p>
                    <p>{saved.jobId.location}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p>No saved jobs</p>
            )}
          </div>
        )}

      
      </div>
    </div>
  )
}

export default JobSeekerDashboard
