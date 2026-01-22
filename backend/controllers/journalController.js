const Journal = require("../models/Journal.js");
const Student = require("../models/details/student-details.model");
const Faculty = require("../models/details/faculty-details.model");

// Helper function to get user role
const getUserRole = async (userId) => {
  try {
    // Check if user is a student
    const student = await Student.findById(userId);
    if (student) {
      console.log('User is a student');
      return 'student';
    }
    
    // Check if user is a faculty
    const faculty = await Faculty.findById(userId);
    if (faculty) {
      console.log('User is a faculty/teacher');
      return 'teacher';
    }
    
    // Default to admin if not found in student/faculty
    console.log('User is admin (default)');
    return 'admin';
  } catch (error) {
    console.error('Error getting user role:', error);
    return 'admin'; // Default to admin on error
  }
};

const createJournal = async (req, res) => {
  try {
    console.log('=== CREATE JOURNAL API CALLED ===');
    console.log('Request body:', req.body);
    console.log('User ID from auth middleware:', req.userId);
    
    const { title, content } = req.body;
    
    if (!title || !content) {
      console.log('Validation failed: missing title or content');
      return res.status(400).json({ 
        success: false, 
        message: "Title and content are required" 
      });
    }

    const role = await getUserRole(req.userId);
    console.log('User role detected:', role);
    
    const journal = await Journal.create({
      userId: req.userId,
      role: role,
      title,
      content
    });

    console.log('Journal created successfully:', journal);
    
    res.status(201).json({
      success: true,
      data: journal
    });
  } catch (err) {
    console.error("Error creating journal:", err);
    res.status(500).json({ 
      success: false, 
      message: err.message || "Failed to create journal entry" 
    });
  }
};

const getMyJournals = async (req, res) => {
  try {
    console.log('=== GET MY JOURNALS API CALLED ===');
    console.log('User ID from auth middleware:', req.userId);
    
    const journals = await Journal.find({ userId: req.userId })
      .sort({ createdAt: -1 });
    
    console.log('Found journals:', journals.length);
    
    res.json({
      success: true,
      data: journals
    });
  } catch (err) {
    console.error("Error fetching journals:", err);
    res.status(500).json({ 
      success: false, 
      message: err.message || "Failed to fetch journals" 
    });
  }
};

const getAllJournals = async (req, res) => {
  try {
    // Check if user is admin
    const userRole = await getUserRole(req.userId);
    if (userRole !== 'admin') {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only."
      });
    }

    const { role, userId } = req.query;
    let filter = {};
    
    if (role) filter.role = role;
    if (userId) filter.userId = userId;

    const journals = await Journal.find(filter)
      .populate('userId', 'firstName lastName email')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: journals
    });
  } catch (err) {
    console.error("Error fetching all journals:", err);
    res.status(500).json({ 
      success: false, 
      message: err.message || "Failed to fetch journals" 
    });
  }
};

const toggleComplete = async (req, res) => {
  try {
    const journal = await Journal.findById(req.params.id);
    
    if (!journal) {
      return res.status(404).json({
        success: false,
        message: "Journal entry not found"
      });
    }

    // Check ownership
    if (journal.userId.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You can only modify your own journals."
      });
    }

    journal.completed = !journal.completed;
    await journal.save();
    
    res.json({
      success: true,
      data: journal
    });
  } catch (err) {
    console.error("Error toggling journal:", err);
    res.status(500).json({ 
      success: false, 
      message: err.message || "Failed to update journal entry" 
    });
  }
};

const updateJournal = async (req, res) => {
  try {
    const { title, content } = req.body;
    const journal = await Journal.findById(req.params.id);
    
    if (!journal) {
      return res.status(404).json({
        success: false,
        message: "Journal entry not found"
      });
    }

    // Check ownership
    if (journal.userId.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You can only modify your own journals."
      });
    }

    if (title) journal.title = title;
    if (content) journal.content = content;
    
    await journal.save();
    
    res.json({
      success: true,
      data: journal
    });
  } catch (err) {
    console.error("Error updating journal:", err);
    res.status(500).json({ 
      success: false, 
      message: err.message || "Failed to update journal entry" 
    });
  }
};

const deleteJournal = async (req, res) => {
  try {
    const journal = await Journal.findById(req.params.id);
    
    if (!journal) {
      return res.status(404).json({
        success: false,
        message: "Journal entry not found"
      });
    }

    // Check ownership (admin can delete any)
    const userRole = await getUserRole(req.userId);
    if (journal.userId.toString() !== req.userId && userRole !== 'admin') {
      return res.status(403).json({
        success: false,
        message: "Access denied. You can only delete your own journals."
      });
    }

    await Journal.findByIdAndDelete(req.params.id);
    
    res.json({
      success: true,
      message: "Journal entry deleted successfully"
    });
  } catch (err) {
    console.error("Error deleting journal:", err);
    res.status(500).json({ 
      success: false, 
      message: err.message || "Failed to delete journal entry" 
    });
  }
};

module.exports = {
  createJournal,
  getMyJournals,
  getAllJournals,
  toggleComplete,
  updateJournal,
  deleteJournal
};
