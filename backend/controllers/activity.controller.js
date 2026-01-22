const ApiResponse = require('../utils/ApiResponse');
const Activity = require('../models/activity.model');

// Create activity
const createActivity = async (req, res) => {
  try {
    const activityData = {
      ...req.body,
      createdAt: new Date()
    };

    const activity = new Activity(activityData);
    await activity.save();

    return ApiResponse.success(activity, 'Activity created successfully').send(res);
  } catch (error) {
    console.error('Error creating activity:', error);
    return ApiResponse.internalServerError('Failed to create activity').send(res);
  }
};

// Get all activities
const getAllActivities = async (req, res) => {
  try {
    const { type, page = 1, limit = 20 } = req.query;
    
    const filter = {};
    if (type) filter.type = type;

    const activities = await Activity.find(filter)
      .populate('studentId', 'firstName lastName studentId')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Activity.countDocuments(filter);

    return ApiResponse.success({
      activities,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    }, 'Activities retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching activities:', error);
    return ApiResponse.internalServerError('Failed to fetch activities').send(res);
  }
};

// Get student activities
const getStudentActivities = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { type, page = 1, limit = 50 } = req.query;

    const filter = { studentId };
    if (type) filter.type = type;

    const activities = await Activity.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Activity.countDocuments(filter);

    return ApiResponse.success(activities, 'Student activities retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching student activities:', error);
    return ApiResponse.internalServerError('Failed to fetch student activities').send(res);
  }
};

// Get activities by type
const getActivitiesByType = async (req, res) => {
  try {
    const { studentId } = req.query;
    const { type } = req.params;

    const filter = { type };
    if (studentId) filter.studentId = studentId;

    const activities = await Activity.find(filter)
      .populate('studentId', 'firstName lastName studentId')
      .sort({ createdAt: -1 })
      .limit(100);

    return ApiResponse.success(activities, 'Activities retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching activities by type:', error);
    return ApiResponse.internalServerError('Failed to fetch activities by type').send(res);
  }
};

// Mark activity as read
const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    const activity = await Activity.findByIdAndUpdate(
      id,
      { isRead: true },
      { new: true }
    );

    if (!activity) {
      return ApiResponse.notFound('Activity not found').send(res);
    }

    return ApiResponse.success(activity, 'Activity marked as read successfully').send(res);
  } catch (error) {
    console.error('Error marking activity as read:', error);
    return ApiResponse.internalServerError('Failed to mark activity as read').send(res);
  }
};

module.exports = {
  createActivity,
  getAllActivities,
  getStudentActivities,
  getActivitiesByType,
  markAsRead
};
