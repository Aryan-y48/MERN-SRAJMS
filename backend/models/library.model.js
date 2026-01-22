const mongoose = require('mongoose');

const libraryResourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  isbn: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['book', 'journal', 'magazine', 'reference', 'thesis', 'other']
  },
  subject: {
    type: String,
    trim: true
  },
  publisher: {
    type: String,
    trim: true
  },
  publishedYear: {
    type: Number
  },
  totalCopies: {
    type: Number,
    required: true,
    min: 1
  },
  availableCopies: {
    type: Number,
    required: true,
    min: 0
  },
  location: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['available', 'borrowed', 'lost', 'damaged', 'maintenance'],
    default: 'available'
  },
  borrowedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student'
  },
  borrowedDate: {
    type: Date
  },
  dueDate: {
    type: Date
  },
  returnDate: {
    type: Date
  },
  fine: {
    type: Number,
    default: 0
  },
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    required: true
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

// Update available copies and status
libraryResourceSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  
  // Update status based on availability
  if (this.availableCopies === 0) {
    this.status = 'borrowed';
  } else if (this.availableCopies > 0 && this.status === 'borrowed') {
    this.status = 'available';
  }
  
  next();
});

module.exports = mongoose.model('LibraryResource', libraryResourceSchema);
