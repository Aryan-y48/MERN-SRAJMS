const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject',
    required: true
  },
  assignedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty',
    required: true
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  dueDate: {
    type: Date,
    required: true
  },
  maxMarks: {
    type: Number,
    default: 100
  },
  status: {
    type: String,
    enum: ['pending', 'submitted', 'graded', 'overdue'],
    default: 'pending'
  },
  submittedAt: {
    type: Date
  },
  submissionFile: {
    type: String
  },
  submittedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student'
  },
  grade: {
    type: Number,
    min: 0,
    max: 100
  },
  feedback: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update status to overdue if due date has passed
assignmentSchema.pre('save', function(next) {
  if (this.dueDate < new Date() && this.status === 'pending') {
    this.status = 'overdue';
  }
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('Assignment', assignmentSchema);
