const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// MongoDB Connection with short timeout
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/job_portal', {
  serverSelectionTimeoutMS: 2000,
  connectTimeoutMS: 2000,
  socketTimeoutMS: 2000
})
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.log('⚠️  MongoDB connection unavailable - using mock data');
    console.log('To enable database features, install MongoDB: https://www.mongodb.com/try/download/community');
  });

// Disable mongoose buffering to allow immediate mock data responses
mongoose.set('bufferCommands', false);

// Log mongoose connection errors
mongoose.connection.on('error', (err) => {
  console.log('MongoDB error:', err.message);
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/jobs', require('./routes/jobs'));
app.use('/api/applications', require('./routes/applications'));
app.use('/api/users', require('./routes/users'));
app.use('/api/employers', require('./routes/employers'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
