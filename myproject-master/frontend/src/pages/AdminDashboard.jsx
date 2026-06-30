import React, { useState, useEffect } from 'react'
import API from '../utils/api'
import '../styles/pages.css'
import {
  LineChart,Line,BarChart,Bar,PieChart,Pie,Cell,XAxis,YAxis,Tooltip,Legend,ResponsiveContainer
} from "recharts";

function AdminDashboard() {
  const [users, setUsers] = useState([])
  const [activeTab, setActiveTab] = useState('users')
  const [stats, setStats] = useState({})
  const [reportData,setReportData] = useState({applications:[],jobs:[],hired:[]})

  useEffect(() => {
    fetchUsers()
    fetchReports()
  }, [])

  const fetchReports = async()=>{

try{

const token = localStorage.getItem("token");


const applications = await API.get('/applications', {
  headers:{
    Authorization:`Bearer ${token}`
  }
})


const jobs = await API.get('/jobs', {
  headers:{
    Authorization:`Bearer ${token}`
  }
})


console.log("APPLICATION DATA",applications.data)
console.log("JOB DATA",jobs.data)


const applicationList =
applications.data.applications || applications.data || []


const jobList =
jobs.data.jobs || jobs.data || []


setReportData({

applications: applicationList,

jobs: jobList,

hired:
applicationList.filter(
app =>
app.status==="accepted" ||
app.status==="hired" ||
app.status==="selected"
)

})


}catch(error){

console.log("REPORT ERROR",error)

}

}

  const fetchUsers = async () => {
    try {
      const response = await API.get('/users')
      setUsers(response.data)
      calculateStats(response.data)
    } catch (error) {
      console.error('Failed to fetch users:', error)
    }
  }

  const calculateStats = (usersList) => {
    setStats({
      totalUsers: usersList.length,
      jobSeekers: usersList.filter(u => u.role === 'job_seeker').length,
      employers: usersList.filter(u => u.role === 'employer').length
    })
  }

  const handleBlockUser = async (userId) => {
    try {
      await API.put(`/users/${userId}/block`)
      fetchUsers()
      alert('User blocked successfully')
    } catch (error) {
      alert('Failed to block user')
    }
  }

  const handleUnblockUser = async (userId) => {
    try {
      await API.put(`/users/${userId}/unblock`)
      fetchUsers()
      alert('User unblocked successfully')
    } catch (error) {
      alert('Failed to unblock user')
    }
  }

  const applicationTrend = Object.values(
    reportData.applications.reduce((acc, app)=>{
      const date = app.createdAt? new Date(app.createdAt): new Date()


      const month = date.toLocaleString( "default",{month:"short"})

      if(!acc[month]){
        acc[month]={ month, applied:0, hired:0}
      }

      acc[month].applied++

      if(
app.status==="accepted" ||
app.status==="hired" ||
app.status==="selected"
){
        acc[month].hired++
      }
      return acc
    },{})
  )
console.log("TREND DATA", applicationTrend)

const userData=[
{
name:"Job Seekers",
value:stats.jobSeekers
},
{
name:"Employers",
value:stats.employers
}
]

const jobStats=[
{
name:"Jobs Posted",
count:reportData.jobs.length
},
{
name:"Applications",
count:reportData.applications.length
},
{
name:"Selected",
count:
reportData.applications.filter(
app =>
[
"accepted",
"hired",
"selected"
].includes(app.status)
).length
}
]

const COLORS=[
"#0088FE",
"#00C49F",
"#FFBB28",
"#FF8042"
]


  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <h1>Admin Dashboard</h1>
        
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p>{stats.totalUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Job Seekers</h3>
            <p>{stats.jobSeekers}</p>
          </div>
          <div className="stat-card">
            <h3>Employers</h3>
            <p>{stats.employers}</p>
          </div>
        </div>

        


      <div className="charts">


        <div className="chart-card">

          <h2>Application Success Trend</h2>

          <ResponsiveContainer width="100%" height={300}>

            <LineChart data={applicationTrend}>

              <XAxis dataKey="month"/>
              <YAxis allowDecimals={false}/>

              <Tooltip/>

              <Legend/>

              <Line type="monotone" dataKey="applied" stroke="#007bff"/>

              <Line type="monotone" dataKey="hired" stroke="#00c853"/>

            </LineChart>
          </ResponsiveContainer>
        </div>



        <div className="chart-card">

          <h2>Website Performance</h2>

          <ResponsiveContainer width="100%" height={300}>

            <BarChart data={jobStats}>

              <XAxis dataKey="name"/>
              <YAxis allowDecimals={false}/>

              <Tooltip/>

              <Bar dataKey="count" fill="#2563eb"/>

            </BarChart>
          </ResponsiveContainer>
        </div>



        <div className="chart-card">

          <h2>User Distribution</h2>

          <ResponsiveContainer width="100%" height={300}>

            <PieChart>

              <Pie data={userData} dataKey="value" nameKey="name" outerRadius={100}>

                {
                  userData.map((entry,index)=>(<Cell key={index} fill={COLORS[index % COLORS.length]}/>))
                }

              </Pie>

              <Tooltip/>

            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

        <div className="dashboard-tabs">
          <button 
            className={activeTab === 'users' ? 'active' : ''} 
            onClick={() => setActiveTab('users')}
          >
            Manage Users
          </button>
        </div>

        {activeTab === 'users' && (
          <div className="tab-content">
            <h2>All Users</h2>
            {users.length > 0 ? (
              <table className="users-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>
                        <span className={user.isBlocked ? 'blocked' : 'active'}>
                          {user.isBlocked ? 'Blocked' : 'Active'}
                        </span>
                      </td>
                      <td>
                        {user.isBlocked ? (
                          <button onClick={() => handleUnblockUser(user._id)} className="btn-success">
                            Unblock
                          </button>
                        ) : (
                          <button onClick={() => handleBlockUser(user._id)} className="btn-danger">
                            Block
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No users found</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard
