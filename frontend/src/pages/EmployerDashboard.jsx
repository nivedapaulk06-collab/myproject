import React, { useState, useEffect } from 'react'
import { useAuthStore } from '../store/authStore'
import API from '../utils/api'
import '../styles/pages.css'

function EmployerDashboard() {
  const user = useAuthStore((state) => state.user)
  const [jobs, setJobs] = useState([])
  const [applications, setApplications] = useState([])
  const [activeTab, setActiveTab] = useState('jobs')
  const [showNewJobForm, setShowNewJobForm] = useState(false)
  const [editingJobId, setEditingJobId] = useState(null);
  const [newJob, setNewJob] = useState({
    title: '',
    description: '',
    companyName: '',
    location: '',
    salary: '',
    jobType: 'Full-time',
    category: '',
    requirements: [],
    imageUrl: '' // New field for image URL
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const jobsRes = await API.get(`/jobs?companyId=${user.id}`)
      const appRes = await API.get(`/applications/employer/${user.id}`)
      setJobs(jobsRes.data)
      setApplications(appRes.data)
    } catch (error) {
      console.error('Failed to fetch data:', error)
    }
  }

  const handleEditClick = (job) => {
  setEditingJobId(job._id); // Store the ID of the job being edited
  setNewJob({
    title: job.title,
    description: job.description,
    companyName: job.companyName,
    location: job.location,
    salary: job.salary,
    jobType: job.jobType,
    category: job.category,
    requirements: job.requirements || [],
    imageUrl: job.imageUrl || ''
  });
  setShowNewJobForm(true); // Open the form container
};

  const handleSaveJob = async () => {
  try {
    if (editingJobId) {
      // If we are editing, send a PUT request to update the job
      await API.put(`/jobs/${editingJobId}`, newJob);
      alert('Job updated successfully');
    } else {
      // Otherwise, send a POST request to create a new job
      await API.post('/jobs', newJob);
      alert('Job posted successfully');
    }
    
    // Reset state after success
    setShowNewJobForm(false);
    setEditingJobId(null);
    setNewJob({
      title: '', description: '', companyName: '', location: '',
      salary: '', jobType: 'Full-time', category: '', requirements: [], imageUrl: ''
    });
    fetchData();
  } catch (error) {
    alert(editingJobId ? 'Failed to update job' : 'Failed to post job');
  }
};

  const handleDeleteJob = async (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await API.delete(`/jobs/${jobId}`)
        fetchData()
        alert('Job deleted successfully')
      } catch (error) {
        alert('Failed to delete job')
      }
    }
  }

  const handleUpdateApplicationStatus = async (appId, status) => {
    try {
      await API.put(`/applications/${appId}`, { status })
      fetchData()
      alert('Application status updated')
    } catch (error) {
      alert('Failed to update status')
    }
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <h1>Employer Dashboard</h1>
        
        <div className="dashboard-tabs">
          <button 
            className={activeTab === 'jobs' ? 'active' : ''} 
            onClick={() => setActiveTab('jobs')}
          >
            Posted Jobs
          </button>
          <button 
            className={activeTab === 'applications' ? 'active' : ''} 
            onClick={() => setActiveTab('applications')}
          >
            Applications
          </button>
        </div>

        {activeTab === 'jobs' && (
          <div className="tab-content">
            <h2>My Posted Jobs</h2>
            {!showNewJobForm ? (
              <button onClick={() => setShowNewJobForm(true)} className="btn-primary">
                Post New Job
              </button>
            ) : (
              <div className="form-container">
                <h3>{editingJobId ? "Edit Job Posting" : "Post a New Job"}</h3>
                <input
                  type="text"
                  placeholder="Job Title"
                  value={newJob.title}
                  onChange={(e) => setNewJob({...newJob, title: e.target.value})}
                />
                <textarea
                  placeholder="Job Description"
                  value={newJob.description}
                  onChange={(e) => setNewJob({...newJob, description: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Company Name"
                  value={newJob.companyName}
                  onChange={(e) => setNewJob({...newJob, companyName: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Location"
                  value={newJob.location}
                  onChange={(e) => setNewJob({...newJob, location: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Salary"
                  value={newJob.salary}
                  onChange={(e) => setNewJob({...newJob, salary: e.target.value})}
                />
                <select value={newJob.jobType} onChange={(e) => setNewJob({...newJob, jobType: e.target.value})}>
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                </select>
                <input
                  type="text"
                  placeholder="Category"
                  value={newJob.category}
                  onChange={(e) => setNewJob({...newJob, category: e.target.value})}
                />
                <div className="form-group">
                  <label>Job Banner Image URL</label>
                    <input
                      type="text"
                      placeholder="Paste an image link (e.g., https://example.com/banner.png)"
                      value={newJob.imageUrl}
                      onChange={(e) => setNewJob({ ...newJob, imageUrl: e.target.value })}
                      className="form-control"
                    />
                </div>

                <textarea
                  placeholder="Requirements (separate each requirement by comma)"
                  value={newJob.requirements.join(", ")}
                  onChange={(e) =>setNewJob({...newJob, requirements: e.target.value.split(",").map(req => req.trim())})}
                />

                <button onClick={handleSaveJob} className="btn-success">
                  {editingJobId ? "Update Job" : "Post Job"}
                </button>
                <button onClick={() => setShowNewJobForm(false)} className="btn-cancel">Cancel</button>
              </div>
            )}
            {jobs.length > 0 && (
              <table className="jobs-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Location</th>
                    <th>Applications</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((job) => (
                    <tr key={job._id}>
                      <td>{job.title}</td>
                      <td>{job.location}</td>
                      <td>{job.applicationCount}</td>
                      <td>
                        <button onClick={() => handleEditClick(job)} className="btn-edit" style={{ marginRight: '8px' }}>Edit</button>
                        <button onClick={() => handleDeleteJob(job._id)} className="btn-delete">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'applications' && (
          <div className="tab-content">
            <h2>Applications Received</h2>
            {applications.length > 0 ? (
              <table className="applications-table">
                <thead>
                  <tr>
                    <th>Candidate Name</th>
                    <th>Job Title</th>
                    <th>Resume</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app) => (
                    <tr key={app._id}>
                      <td>{app.userId.name}</td>
                      <td>{app.jobId.title}</td>
                      <td>
                        {app.resume ? (
                          <a href={`http://localhost:5000/${app.resume}`} target="_blank" rel="noopener noreferrer">
                            View Resume
                          </a>
                        ) : (
                          "No resume uploaded"
                        )}
                      </td>
                      <td>{app.status}</td>
                      <td>
                        <select onChange={(e) => handleUpdateApplicationStatus(app._id, e.target.value)}>
                          <option value="">Select Status</option>
                          <option value="under_review">Under Review</option>
                          <option value="accepted">Accept</option>
                          <option value="rejected">Reject</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No applications yet</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default EmployerDashboard
