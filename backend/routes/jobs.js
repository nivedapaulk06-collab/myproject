const express = require('express');
const Job = require('../models/Job');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Get all jobs (public)
router.get('/', async (req, res) => {
  console.log('Received GET /api/jobs', req.query);
  try {
    const { search, category, location, companyId } = req.query;
    let filter = { isActive: true };

// If a companyId is provided, restrict the results to that employer
if (companyId) {
    filter.companyId = companyId;
}

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { companyName: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (category) {
      filter.category = category;
    }

    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }

    const jobs = await Job.find(filter).populate('companyId', 'name');
    res.json(jobs);
  } catch (error) {
    console.log('Database error, returning mock data:', error.message);
    
    // Return mock data if MongoDB is unavailable
    const mockJobs = [
      {
        _id: '1',
        title: 'Senior React Developer',
        companyName: 'Tech Solutions Inc',
        category: 'Technology',
        location: 'New York, NY',
        salary: '$120,000 - $150,000',
        description: 'We are looking for an experienced React developer to join our team.',
        requirements: ['React', 'JavaScript', '5+ years experience'],
        postedDate: new Date(),
        isActive: true
      },
      {
        _id: '2',
        title: 'Full Stack Developer',
        companyName: 'Digital Innovations',
        category: 'Technology',
        location: 'San Francisco, CA',
        salary: '$130,000 - $160,000',
        description: 'Join our innovative team as a Full Stack Developer.',
        requirements: ['Node.js', 'React', 'MongoDB'],
        postedDate: new Date(),
        isActive: true
      },
      {
        _id: '3',
        title: 'Financial Analyst',
        companyName: 'Global Finance Ltd',
        category: 'Finance',
        location: 'London, UK',
        salary: '$100,000 - $130,000',
        description: 'Seeking a talented financial analyst for our growing team.',
        requirements: ['Excel', 'Financial Analysis', '3+ years experience'],
        postedDate: new Date(),
        isActive: true
      }
    ];
    
    // Apply filters to mock data
    let filteredJobs = mockJobs;
    
    if (req.query.search) {
      const searchLower = req.query.search.toLowerCase();
      filteredJobs = filteredJobs.filter(job => 
        job.title.toLowerCase().includes(searchLower) ||
        job.companyName.toLowerCase().includes(searchLower)
      );
    }
    
    if (req.query.category) {
      filteredJobs = filteredJobs.filter(job => job.category === req.query.category);
    }
    
    if (req.query.location) {
      const locLower = req.query.location.toLowerCase();
      filteredJobs = filteredJobs.filter(job => 
        job.location.toLowerCase().includes(locLower)
      );
    }
    
    res.json(filteredJobs);
  }
});

// Get single job
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('companyId');
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch job', error: error.message });
  }
});

// Create job (employer only)
router.post('/', authMiddleware, roleMiddleware(['employer']), async (req, res) => {
  try {
    const { title, description, companyName, location, salary, jobType, category, requirements } = req.body;
    
    const job = new Job({
      title,
      description,
      companyName,
      location,
      salary,
      jobType,
      category,
      requirements,
      companyId: req.user.id
    });

    await job.save();
    res.status(201).json({ message: 'Job posted successfully', job });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create job', error: error.message });
  }
});

// Update job (employer only)
router.put('/:id', authMiddleware, roleMiddleware(['employer']), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.companyId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    Object.assign(job, req.body);
    await job.save();
    res.json({ message: 'Job updated successfully', job });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update job', error: error.message });
  }
});

// Delete job (employer only)
router.delete('/:id', authMiddleware, roleMiddleware(['employer']), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.companyId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete job', error: error.message });
  }
});

module.exports = router;
