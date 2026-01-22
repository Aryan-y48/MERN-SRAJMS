const ApiResponse = require('../utils/ApiResponse');
const Assignment = require('../models/assignment.model');

// Create assignment
const createAssignment = async (req, res) => {
  try {
    const assignmentData = {
      ...req.body,
      assignedBy: req.user.id
    };

    const assignment = new Assignment(assignmentData);
    await assignment.save();

    return ApiResponse.success(assignment, 'Assignment created successfully').send(res);
  } catch (error) {
    console.error('Error creating assignment:', error);
    return ApiResponse.internalServerError('Failed to create assignment').send(res);
  }
};

// Get all assignments
const getAllAssignments = async (req, res) => {
  try {
    const { subject, status, page = 1, limit = 10 } = req.query;
    
    const filter = {};
    if (subject) filter.subject = subject;
    if (status) filter.status = status;

    const assignments = await Assignment.find(filter)
      .populate('subject', 'name code')
      .populate('assignedTo', 'firstName lastName email')
      .populate('assignedBy', 'firstName lastName')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Assignment.countDocuments(filter);

    return ApiResponse.success({
      assignments,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    }, 'Assignments retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching assignments:', error);
    return ApiResponse.internalServerError('Failed to fetch assignments').send(res);
  }
};

// Get assignment details
const getAssignmentDetails = async (req, res) => {
  try {
    const { id } = req.params;
    
    const assignment = await Assignment.findById(id)
      .populate('subject', 'name code credits')
      .populate('assignedTo', 'firstName lastName email studentId')
      .populate('assignedBy', 'firstName lastName')
      .populate('submittedBy', 'firstName lastName');

    if (!assignment) {
      return ApiResponse.notFound('Assignment not found').send(res);
    }

    return ApiResponse.success(assignment, 'Assignment details retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching assignment details:', error);
    return ApiResponse.internalServerError('Failed to fetch assignment details').send(res);
  }
};

// Update assignment
const updateAssignment = async (req, res) => {
  try {
    const { id } = req.params;
    
    const assignment = await Assignment.findByIdAndUpdate(
      id,
      { ...req.body, updatedAt: new Date() },
      { new: true }
    ).populate('subject', 'name code');

    if (!assignment) {
      return ApiResponse.notFound('Assignment not found').send(res);
    }

    return ApiResponse.success(assignment, 'Assignment updated successfully').send(res);
  } catch (error) {
    console.error('Error updating assignment:', error);
    return ApiResponse.internalServerError('Failed to update assignment').send(res);
  }
};

// Delete assignment
const deleteAssignment = async (req, res) => {
  try {
    const { id } = req.params;
    
    const assignment = await Assignment.findByIdAndDelete(id);

    if (!assignment) {
      return ApiResponse.notFound('Assignment not found').send(res);
    }

    return ApiResponse.success(assignment, 'Assignment deleted successfully').send(res);
  } catch (error) {
    console.error('Error deleting assignment:', error);
    return ApiResponse.internalServerError('Failed to delete assignment').send(res);
  }
};

module.exports = {
  createAssignment,
  getAllAssignments,
  getAssignmentDetails,
  updateAssignment,
  deleteAssignment
};
