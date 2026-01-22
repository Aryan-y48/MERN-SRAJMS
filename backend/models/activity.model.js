const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  type: {
    type: String,
    enum: ['assignment', 'grade', 'attendance', 'exam', 'notice', 'library', 'profile'],
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  metadata: {
    assignmentId: mongoose.Schema.Types.ObjectId,
    gradeId: mongoose.Schema.Types.ObjectId,
    examId: mongoose.Schema.Types.ObjectId,
    subject: mongoose.Schema.Types.ObjectId,
    score: Number,
    totalMarks: Number,
    // Add other metadata fields as needed
  },
  isRead: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for efficient queries
activitySchema.index({ studentId: 1, createdAt: -1 });
activitySchema.index({ type: 1, createdAt: -1 });

module.exports = mongoose.model('Activity', activitySchema);
