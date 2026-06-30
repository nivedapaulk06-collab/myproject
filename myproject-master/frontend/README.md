# Online Job Portal - Frontend

## Overview
Frontend for the Online Job Portal application built with React, Vite, and Zustand.

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

Development mode:
```bash
npm run dev
```

The application will run on `http://localhost:3000`

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
│   └── Navbar.jsx
├── pages/           # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── JobDetails.jsx
│   ├── JobSeekerDashboard.jsx
│   ├── EmployerDashboard.jsx
│   ├── AdminDashboard.jsx
│   └── ProfilePage.jsx
├── store/           # Zustand store for state management
│   └── authStore.js
├── utils/           # Utility functions
│   └── api.js
├── styles/          # CSS files
│   ├── index.css
│   ├── navbar.css
│   └── pages.css
├── App.jsx          # Main App component
└── main.jsx         # Entry point
```

## Features

### Job Seeker
- ✅ Register & Login
- ✅ Browse job listings
- ✅ Search jobs by title, location, category
- ✅ View job details
- ✅ Apply for jobs
- ✅ Save jobs
- ✅ Track application status
- ✅ Manage profile
- ✅ Upload resume

### Employer
- ✅ Register & Login
- ✅ Post new jobs
- ✅ Edit/Delete jobs
- ✅ View job applicants
- ✅ Update application status
- ✅ Manage company profile

### Admin
- ✅ Admin login with predefined credentials
- ✅ View all users
- ✅ Block/Unblock users
- ✅ View statistics (total users, employers, job seekers)

## State Management

Uses Zustand for authentication state:
- `token`: JWT authentication token
- `user`: Current logged-in user info
- `setAuth`: Set authentication token and user
- `logout`: Clear authentication

## API Integration

The frontend connects to the backend API at `http://localhost:5000/api`

All API calls go through the configured axios instance in `utils/api.js` which:
- Automatically includes JWT token in authorization header
- Handles request/response interceptors

## Environment Setup

For local development:
1. Ensure backend is running on `http://localhost:5000`
2. The Vite config includes proxy setup for API calls

## Responsive Design

The application is fully responsive and works on:
- Desktop (1200px and above)
- Tablet (768px - 1199px)
- Mobile (below 768px)

## Styling

Uses vanilla CSS with:
- Flexbox for layouts
- CSS Grid for complex layouts
- Media queries for responsive design
- CSS transitions for smooth animations

## Color Scheme

- Primary: #007bff (Blue)
- Success: #28a745 (Green)
- Danger: #dc3545 (Red)
- Warning: #ffc107 (Yellow)
- Secondary: #6c757d (Gray)

## Performance Optimizations

- Code splitting with React Router
- Lazy loading for pages
- Optimized CSS with minimal reflows
- Efficient state management with Zustand

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

**Backend Connection Error:**
- Ensure backend is running on port 5000
- Check CORS settings in backend

**Login Issues:**
- Clear browser storage/cache
- Check network tab for API errors

**Page Not Loading:**
- Check React Router configuration
- Verify all imports are correct

## License
ISC
