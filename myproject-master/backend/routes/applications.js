const multer = require("multer");
const path = require("path");
const express = require('express');
const Application = require('../models/Application');
const SavedJob = require('../models/SavedJob');
const Job = require('../models/Job');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

const router = express.Router();

// Apply for job
router.post('/', authMiddleware, roleMiddleware(['job_seeker']), upload.single('resume'), async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;
    const resume = req.file ? req.file.path : null;

    // Check if already applied
    const existingApplication = await Application.findOne({ jobId, userId: req.user.id });
    if (existingApplication) {
      return res.status(400).json({ message: 'Already applied for this job' });
    }

    const application = new Application({
      jobId,
      userId: req.user.id,
      resume,
      coverLetter
    });

    await application.save();
    
    // Update job application count
    await Job.findByIdAndUpdate(jobId, { $inc: { applicationCount: 1 } });

    res.status(201).json({ message: 'Application submitted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to apply', error: error.message });
  }
});

// Get all applications (Admin reports)
router.get('/', authMiddleware, async (req, res) => {

  try {

    const applications = await Application.find()
      .populate('jobId')
      .populate('userId');

    res.json(applications);

  } catch(error){

    res.status(500).json({
      message:'Failed to fetch applications',
      error:error.message
    });

  }

});

// Get applications for job seeker
router.get('/seeker/:userId', authMiddleware, async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.params.userId })
      .populate('jobId');
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch applications', error: error.message });
  }
});

// Get applications for employer
router.get('/employer/:companyId', authMiddleware, roleMiddleware(['employer']), async (req, res) => {
  try {
    const jobs = await Job.find({ companyId: req.params.companyId });
    const jobIds = jobs.map(job => job._id);
    const applications = await Application.find({ jobId: { $in: jobIds } })
      .populate('jobId')
      .populate('userId');
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch applications', error: error.message });
  }
});

// Update application status
router.put('/:applicationId', authMiddleware, roleMiddleware(['employer']), async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findByIdAndUpdate(
      req.params.applicationId,
      { status, updatedDate: Date.now() },
      { new: true }
    );
    res.json({ message: 'Application updated successfully', application });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update application', error: error.message });
  }
});

// Save job
router.post('/save-job', authMiddleware, roleMiddleware(['job_seeker']), async (req, res) => {
  try {
    const { jobId } = req.body;

    const existingSave = await SavedJob.findOne({ jobId, userId: req.user.id });
    if (existingSave) {
      return res.status(400).json({ message: 'Job already saved' });
    }

    const savedJob = new SavedJob({
      userId: req.user.id,
      jobId
    });

    await savedJob.save();
    res.status(201).json({ message: 'Job saved successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to save job', error: error.message });
  }
});

// Get saved jobs
router.get('/saved/:userId', authMiddleware, async (req, res) => {
  try {
    const savedJobs = await SavedJob.find({ userId: req.params.userId })
      .populate('jobId');
    res.json(savedJobs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch saved jobs', error: error.message });
  }
});

module.exports = router;
