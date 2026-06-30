import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../utils/api'
import '../styles/pages.css'
import Footer from '../components/Footer'

function Home() {
  const [jobs, setJobs] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [location, setLocation] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    fetchJobs()
  }, [])

  const fetchJobs = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (search) params.append('search', search)
      if (category) params.append('category', category)
      if (location) params.append('location', location)

      const response = await API.get(`/jobs?${params}`)
      setJobs(response.data)
    } catch (error) {
      console.error('Failed to fetch jobs:', error)
    }
    setLoading(false)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    fetchJobs()
  }

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Find Your Dream Job</h1>
        <p>Explore thousands of job opportunities</p>
      </section>

      <section className="search-section">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search by job title or company"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </section>

      <section className="jobs-section">
        <h2>Available Jobs</h2>
        {loading ? (
          <p>Loading...</p>
        ) : jobs.length > 0 ? (
          <div className="jobs-grid">
            {jobs.map((job) => (
              <div key={job._id} className="job-card">
                {job.imageUrl && (
                <img 
                  src={job.imageUrl} 
                  alt={`${job.title} banner`} 
                  className="job-card-banner" 
                />
                )}
                <h3>{job.title}</h3>
                <p className="company">{job.companyName}</p>
                <p className="location">{job.location}</p>
                <p className="salary">{job.salary}</p>
                <p className="job-type">{job.jobType}</p>
                <button onClick={() => navigate(`/jobs/${job._id}`)}>
                  View Details
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p>No jobs found</p>
        )}
      </section>

      <Footer />
      
    </div>
  )
}

export default Home
