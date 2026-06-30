const express = require('express');
const User = require('../models/User');
const Job = require('../models/Job');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Get employer profile
router.get('/:id', async (req, res) => {
  try {
    const employer = await User.findById(req.params.id).select('-password');
    if (!employer || employer.role !== 'employer') {
      return res.status(404).json({ message: 'Employer not found' });
    }

    const jobsCount = await Job.countDocuments({ companyId: employer._id, isActive: true });
    
    res.json({ ...employer.toObject(), jobsCount });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch employer', error: error.message });
  }
});

// Update employer profile
router.put('/:id', authMiddleware, roleMiddleware(['employer']), async (req, res) => {
  try {
    if (req.user.id !== req.params.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const employer = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).select('-password');

    res.json({ message: 'Profile updated successfully', employer });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update profile', error: error.message });
  }
});

module.exports = router;
