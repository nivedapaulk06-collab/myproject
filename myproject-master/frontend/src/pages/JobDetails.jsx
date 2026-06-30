import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import API from '../utils/api'
import '../styles/pages.css'

function JobDetails() {
  const { id } = useParams()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [applied, setApplied] = useState(false)
  const [saved, setSaved] = useState(false)
  const token = useAuthStore((state) => state.token)
  const user = useAuthStore((state) => state.user)
  const [resume, setResume] = useState(null)

  useEffect(() => {
    fetchJob()
  }, [id])

  const fetchJob = async () => {
    try {
      const response = await API.get(`/jobs/${id}`)
      setJob(response.data)
    } catch (error) {
      console.error('Failed to fetch job:', error)
    }
    setLoading(false)
  }

  const handleApply = async () => {
    if (!token) {
      window.location.href = '/login'
      return
    }

   if (!resume) {
      alert('Please upload your resume before applying.')
      return
    }

    const formData = new FormData()

    formData.append("jobId", id)
    formData.append("resume", resume)
    formData.append("coverLetter","")

    try {

    await API.post('/applications', formData, {
      headers:{
        "Content-Type":"multipart/form-data"
      }
    })

    setApplied(true)
    alert("Application submitted successfully!")

  } catch(error){

    alert(error.response?.data?.message || "Failed to apply")

  }
}

  const handleSaveJob = async () => {
    if (!token) {
      window.location.href = '/login'
      return
    }

    try {
      await API.post('/applications/save-job', {
        jobId: id
      })
      setSaved(true)
      alert('Job saved successfully!')
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to save job')
    }
  }

  if (loading) return <div className="loading">Loading...</div>
  if (!job) return <div className="error">Job not found</div>

  return (
    <div className="job-details-page">
      <div className="job-details-container">
        <h1>{job.title}</h1>
        <p className="company">{job.companyName}</p>
        
        <div className="job-info">
          <div className="info-item">
            <strong>Location:</strong> {job.location}
          </div>
          <div className="info-item">
            <strong>Salary:</strong> {job.salary}
          </div>
          <div className="info-item">
            <strong>Type:</strong> {job.jobType}
          </div>
          <div className="info-item">
            <strong>Category:</strong> {job.category}
          </div>
        </div>

        <div className="job-description">
          <h2>Description</h2>
          <p>{job.description}</p>
        </div>

        <div className="job-requirements">
          <h2>Requirements</h2>
          <ul>
            {job.requirements?.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>
        </div>

        <div>

        <label>
        Upload Resume (PDF)
        </label>

        <input
        type="file"
        accept=".pdf"
        onChange={(e)=>setResume(e.target.files[0])}
        />

        </div>

        <div className="job-actions">
          {user?.role === 'employer' ? (
          <p className="view-only-text" style={{ color: '#ff4d4d', fontWeight: 'bold' }}>
            Viewing as Employer (Applications Disabled)
          </p>
           ) : (
      <>
      <button
        className="btn-apply"
        onClick={handleApply}
        disabled={applied}
      >
        {applied ? 'Already Applied' : 'Apply Now'}
      </button>
      <button
        className="btn-save"
        onClick={handleSaveJob}
        disabled={saved}
      >
        {saved ? 'Job Saved' : 'Save Job'}
      </button>
    </>
  )}
</div>

        
      </div>
    </div>
  )
}

export default JobDetails
