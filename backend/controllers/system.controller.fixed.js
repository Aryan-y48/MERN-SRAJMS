const ApiResponse = require('../utils/ApiResponse');
const Student = require('../models/details/student-details.model');
const Faculty = require('../models/details/faculty-details.model');
const Branch = require('../models/branch.model');
const Subject = require('../models/subject.model');
const Admin = require('../models/details/admin-details.model');
const Notice = require('../models/notice.model');

// Get system statistics
const getSystemStats = async (req, res) => {
  try {
    // Get counts from all collections
    const [
      studentCount,
      facultyCount,
      branchCount,
      subjectCount,
      adminCount,
      activeNoticesCount
    ] = await Promise.all([
      Student.countDocuments({ status: 'active' }),
      Faculty.countDocuments({ status: 'active' }),
      Branch.countDocuments(),
      Subject.countDocuments(),
      Admin.countDocuments(),
      Notice.countDocuments({ 
        status: 'active',
        expiryDate: { $gte: new Date() }
      })
    ]);

    return ApiResponse.success({
      totalStudents: studentCount,
      totalFaculty: facultyCount,
      totalBranches: branchCount,
      totalSubjects: subjectCount,
      totalAdmins: adminCount,
      activeNotices: activeNoticesCount
    }, 'System statistics retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching system stats:', error);
    return ApiResponse.internalServerError('Failed to fetch system statistics').send(res);
  }
};

// Get detailed system information
const getSystemInfo = async (req, res) => {
  try {
    const stats = await getSystemStats();
    
    // Get additional system information
    const systemInfo = {
      ...stats.data,
      systemHealth: {
        database: 'connected',
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        nodeVersion: process.version,
        environment: process.env.NODE_ENV || 'development'
      },
      lastUpdated: new Date()
    };

    return ApiResponse.success(systemInfo, 'System information retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching system info:', error);
    return ApiResponse.internalServerError('Failed to fetch system information').send(res);
  }
};

module.exports = {
  getSystemStats,
  getSystemInfo
};
