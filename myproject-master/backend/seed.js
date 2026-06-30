const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

async function seedAdminUser() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/job_portal');
    
    const User = require('./models/User');
    
    // Check if admin already exists
    const adminExists = await User.findOne({ email: 'admin@jobportal.com' });
    
    if (adminExists) {
      console.log('Admin user already exists');
      process.exit(0);
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    // Create admin user
    const admin = new User({
      name: 'Admin User',
      email: 'admin@jobportal.com',
      password: hashedPassword,
      role: 'admin',
      phone: '+1234567890',
      location: 'Admin Office',
      headline: 'System Administrator'
    });
    
    await admin.save();
    console.log('✅ Admin user created successfully');
    console.log('Email: admin@jobportal.com');
    console.log('Password: admin123');
    console.log('⚠️  Please change the password after first login!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin user:', error);
    process.exit(1);
  }
}

seedAdminUser();
