const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['applied', 'under_review', 'accepted', 'rejected'],
    default: 'applied'
  },
  createdAt: {
    type:Date,
    default:Date.now
  },
  resume:{
  type:String
  },
  appliedDate: {
    type: Date,
    default: Date.now
  },
  updatedDate: Date
});

module.exports = mongoose.model('Application', applicationSchema);
