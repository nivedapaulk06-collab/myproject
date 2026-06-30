# Online Job Portal - Backend

## Overview
Backend for the Online Job Portal application built with Node.js, Express, and MongoDB.

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB URI and JWT secret:
```
MONGODB_URI=mongodb://localhost:27017/job_portal
JWT_SECRET=your_secure_jwt_secret
PORT=5000
NODE_ENV=development
```

## Running the Server

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Jobs
- `GET /api/jobs` - Get all jobs (with search, filter)
- `GET /api/jobs/:id` - Get job details
- `POST /api/jobs` - Create job (Employer only)
- `PUT /api/jobs/:id` - Update job (Employer only)
- `DELETE /api/jobs/:id` - Delete job (Employer only)

### Applications
- `POST /api/applications` - Apply for job
- `GET /api/applications/seeker/:userId` - Get job seeker applications
- `GET /api/applications/employer/:companyId` - Get employer applications
- `PUT /api/applications/:applicationId` - Update application status
- `POST /api/applications/save-job` - Save job
- `GET /api/applications/saved/:userId` - Get saved jobs

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `GET /api/users` - Get all users (Admin only)
- `PUT /api/users/:id/block` - Block user (Admin only)
- `PUT /api/users/:id/unblock` - Unblock user (Admin only)

### Employers
- `GET /api/employers/:id` - Get employer profile
- `PUT /api/employers/:id` - Update employer profile

## Database Schema

### User
- name: String
- email: String (unique)
- password: String (hashed)
- role: 'job_seeker' | 'employer' | 'admin'
- phone: String
- location: String
- profileImage: String
- resume: String
- headline: String
- bio: String
- skills: [String]
- isBlocked: Boolean
- createdAt: Date

### Job
- title: String
- description: String
- companyName: String
- companyId: ObjectId (ref: User)
- location: String
- salary: String
- jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Freelance'
- category: String
- requirements: [String]
- postedDate: Date
- applicationCount: Number
- isActive: Boolean

### Application
- jobId: ObjectId (ref: Job)
- userId: ObjectId (ref: User)
- status: 'applied' | 'under_review' | 'accepted' | 'rejected'
- resume: String
- coverLetter: String
- appliedDate: Date
- updatedDate: Date

### SavedJob
- userId: ObjectId (ref: User)
- jobId: ObjectId (ref: Job)
- savedDate: Date

## Features

✅ User Authentication (JWT)
✅ Role-based Access Control (Job Seeker, Employer, Admin)
✅ Job Listings with Search & Filters
✅ Job Application Management
✅ Save Jobs Feature
✅ Resume Upload
✅ User & Employer Profile Management
✅ Admin Panel for User Management
✅ Account Blocking/Unblocking

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running on your system
- Check your MongoDB URI in .env file

**JWT Token Issues:**
- Generate a strong JWT secret
- Ensure token is included in Authorization header as: `Bearer <token>`

## License
ISC
