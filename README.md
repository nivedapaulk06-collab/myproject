# Online Job Portal

A full-stack web application where employers can post jobs, job seekers can apply for jobs, and administrators can manage users and job postings.

## Project Overview

This is a comprehensive Online Job Portal built with:
- **Frontend**: React + Vite + Zustand
- **Backend**: Node.js + Express + MongoDB
- **Database**: MongoDB

## Features

### For Job Seekers
- Create an account and login
- Browse all available jobs
- Search jobs by title, location, and category
- View detailed job information
- Apply for jobs
- Save jobs for later
- Track application status
- Manage profile and upload resume
- Logout

### For Employers
- Create an account and login
- Post new job listings
- Edit and delete job postings
- View all job applicants
- Accept or reject applications
- Manage company profile
- Track applications
- Logout

### For Admins
- Login with predefined credentials
- View all users in the system
- View statistics (total users, employers, job seekers)
- Block/Unblock user accounts
- Monitor job postings
- Manage application status
- Logout

## Project Structure

```
just_try/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   ├── Application.js
│   │   └── SavedJob.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── jobs.js
│   │   ├── applications.js
│   │   ├── users.js
│   │   └── employers.js
│   ├── middleware/
│   │   └── auth.js
│   ├── package.json
│   ├── server.js
│   ├── .env.example
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── JobDetails.jsx
│   │   │   ├── JobSeekerDashboard.jsx
│   │   │   ├── EmployerDashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── ProfilePage.jsx
│   │   ├── store/
│   │   │   └── authStore.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── index.css
│   │   │   ├── navbar.css
│   │   │   └── pages.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── README.md
│
└── README.md (this file)
```

## Installation & Setup

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
MONGODB_URI=mongodb://localhost:27017/job_portal
JWT_SECRET=your_secure_jwt_secret
PORT=5000
NODE_ENV=development
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Database Setup

### MongoDB Installation

**Windows:**
1. Download MongoDB from https://www.mongodb.com/try/download/community
2. Run the installer
3. Follow the installation wizard
4. MongoDB will be installed as a service

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
curl -fsSL https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiline" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

### Verify MongoDB is Running
```bash
mongosh
```

## API Endpoints

### Auth Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Job Endpoints
- `GET /api/jobs` - Get all jobs with search/filter
- `GET /api/jobs/:id` - Get job details
- `POST /api/jobs` - Create job (Employer only)
- `PUT /api/jobs/:id` - Update job (Employer only)
- `DELETE /api/jobs/:id` - Delete job (Employer only)

### Application Endpoints
- `POST /api/applications` - Apply for job
- `GET /api/applications/seeker/:userId` - Get seeker applications
- `GET /api/applications/employer/:companyId` - Get employer applications
- `PUT /api/applications/:applicationId` - Update application status
- `POST /api/applications/save-job` - Save job
- `GET /api/applications/saved/:userId` - Get saved jobs

### User Endpoints
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `GET /api/users` - Get all users (Admin only)
- `PUT /api/users/:id/block` - Block user (Admin only)
- `PUT /api/users/:id/unblock` - Unblock user (Admin only)

### Employer Endpoints
- `GET /api/employers/:id` - Get employer profile
- `PUT /api/employers/:id` - Update employer profile

## Test Credentials

### Admin Login
- **Email**: admin@jobportal.com
- **Password**: admin123
- (Note: Predefined in backend, add to MongoDB manually)

## Key Technologies

- **React 18** - UI library
- **Vite** - Build tool
- **React Router v6** - Routing
- **Zustand** - State management
- **Axios** - HTTP client
- **Node.js** - Server runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Features Implemented

✅ User authentication and authorization
✅ Role-based access control (Job Seeker, Employer, Admin)
✅ Job listings with search and filtering
✅ Job application management
✅ Save jobs feature
✅ Resume upload functionality
✅ Profile management
✅ Admin dashboard
✅ User blocking/unblocking
✅ Responsive design
✅ Modern UI with CSS

## Future Enhancements

- Dark mode toggle
- Email notifications
- Interview scheduling
- Rating and reviews system
- Advanced job filters
- Job recommendations
- Skill-based job matching
- Application timeline
- Chat between employer and candidate
- Payment integration
- Analytics dashboard

## Troubleshooting

**1. MongoDB Connection Error**
- Ensure MongoDB service is running
- Check MongoDB URI in .env file
- Verify port 27017 is not blocked

**2. Backend Connection Error**
- Ensure backend server is running on port 5000
- Check CORS configuration

**3. Frontend Not Loading**
- Clear browser cache
- Restart development server
- Check for console errors in browser dev tools

**4. Authentication Issues**
- Clear browser localStorage
- Re-login and get new token
- Check token expiration

## License

ISC

## Support

For issues and questions, please create an issue in the project repository.

---

**Created for ICT Academy of Kerala FSD Projects**
