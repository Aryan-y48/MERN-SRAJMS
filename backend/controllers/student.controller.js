const ApiResponse = require('../utils/ApiResponse');
const Assignment = require('../models/assignment.model');
const Student = require('../models/details/student-details.model');
const Attendance = require('../models/attendance.model');
const Grade = require('../models/grade.model');
const Activity = require('../models/activity.model');
const LibraryResource = require('../models/library.model');

// Get student assignments
const getStudentAssignments = async (req, res) => {
  try {
    const { studentId } = req.params;
    
    const assignments = await Assignment.find({ 
      assignedTo: studentId,
      status: { $in: ['pending', 'completed', 'overdue'] }
    }).populate('subject', 'name code')
      .populate('assignedBy', 'firstName lastName')
      .sort({ dueDate: 1 });

    return ApiResponse.success(assignments, 'Student assignments retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching student assignments:', error);
    return ApiResponse.internalServerError('Failed to fetch assignments').send(res);
  }
};

// Get student attendance
const getStudentAttendance = async (req, res) => {
  try {
    const { studentId } = req.params;
    
    const attendance = await Attendance.find({ studentId })
      .populate('subject', 'name code')
      .sort({ date: -1 });

    // Calculate attendance statistics
    const totalClasses = attendance.length;
    const presentClasses = attendance.filter(a => a.status === 'present').length;
    const percentage = totalClasses > 0 ? Math.round((presentClasses / totalClasses) * 100) : 0;

    const attendanceStats = {
      percentage,
      presentDays: presentClasses,
      absentDays: totalClasses - presentClasses,
      totalDays: totalClasses,
      details: attendance
    };

    return ApiResponse.success(attendanceStats, 'Student attendance retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching student attendance:', error);
    return ApiResponse.internalServerError('Failed to fetch attendance').send(res);
  }
};

// Get student grades
const getStudentGrades = async (req, res) => {
  try {
    const { studentId } = req.params;
    
    const grades = await Grade.find({ studentId })
      .populate('subject', 'name code credits')
      .populate('exam', 'name type')
      .sort({ semester: 1, subject: 1 });

    return ApiResponse.success(grades, 'Student grades retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching student grades:', error);
    return ApiResponse.internalServerError('Failed to fetch grades').send(res);
  }
};

// Get student latest grade
const getLatestGrade = async (req, res) => {
  try {
    const { studentId } = req.params;
    
    const latestGrade = await Grade.findOne({ studentId })
      .populate('subject', 'name')
      .sort({ createdAt: -1 });

    return ApiResponse.success(latestGrade, 'Latest grade retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching latest grade:', error);
    return ApiResponse.internalServerError('Failed to fetch latest grade').send(res);
  }
};

// Get student GPA
const getStudentGPA = async (req, res) => {
  try {
    const { studentId } = req.params;
    
    const grades = await Grade.find({ studentId }).populate('subject', 'credits');
    
    // Calculate GPA
    const gradePoints = {
      'A+': 4.0, 'A': 4.0, 'A-': 3.7,
      'B+': 3.3, 'B': 3.0, 'B-': 2.7,
      'C+': 2.3, 'C': 2.0, 'C-': 1.7,
      'D+': 1.3, 'D': 1.0, 'F': 0.0
    };
    
    let totalPoints = 0;
    let totalCredits = 0;
    let overallGrade = 'N/A';
    
    grades.forEach(grade => {
      const points = gradePoints[grade.grade] || 0;
      const credits = grade.subject?.credits || 1;
      totalPoints += points * credits;
      totalCredits += credits;
    });
    
    const gpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';
    
    // Determine overall grade
    if (totalCredits > 0) {
      const avgPoints = totalPoints / totalCredits;
      if (avgPoints >= 3.7) overallGrade = 'A';
      else if (avgPoints >= 3.3) overallGrade = 'B+';
      else if (avgPoints >= 3.0) overallGrade = 'B';
      else if (avgPoints >= 2.3) overallGrade = 'C+';
      else if (avgPoints >= 2.0) overallGrade = 'C';
      else if (avgPoints >= 1.3) overallGrade = 'D+';
      else if (avgPoints >= 1.0) overallGrade = 'D';
      else overallGrade = 'F';
    }

    return ApiResponse.success({
      gpa: parseFloat(gpa),
      overallGrade,
      totalCredits,
      totalCourses: grades.length
    }, 'Student GPA calculated successfully').send(res);
  } catch (error) {
    console.error('Error calculating GPA:', error);
    return ApiResponse.internalServerError('Failed to calculate GPA').send(res);
  }
};

// Get student activities
const getStudentActivities = async (req, res) => {
  try {
    const { studentId } = req.params;
    
    const activities = await Activity.find({ studentId })
      .sort({ createdAt: -1 })
      .limit(50);

    return ApiResponse.success(activities, 'Student activities retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching student activities:', error);
    return ApiResponse.internalServerError('Failed to fetch activities').send(res);
  }
};

// Get student library resources
const getStudentLibraryResources = async (req, res) => {
  try {
    const { studentId } = req.params;
    
    const borrowedBooks = await LibraryResource.find({
      borrowedBy: studentId,
      status: 'borrowed'
    }).sort({ borrowedDate: -1 });

    return ApiResponse.success(borrowedBooks, 'Student library resources retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching library resources:', error);
    return ApiResponse.internalServerError('Failed to fetch library resources').send(res);
  }
};

// Submit assignment
const submitAssignment = async (req, res) => {
  try {
    const { assignmentId } = req.params;
    const { submittedAt, submissionFile } = req.body;
    const studentId = req.user.id;

    const assignment = await Assignment.findByIdAndUpdate(
      assignmentId,
      {
        status: 'submitted',
        submittedAt: new Date(submittedAt),
        submissionFile,
        submittedBy: studentId
      },
      { new: true }
    );

    if (!assignment) {
      return ApiResponse.notFound('Assignment not found').send(res);
    }

    // Log activity
    await Activity.create({
      studentId,
      type: 'assignment',
      title: `Submitted: ${assignment.title}`,
      description: `Assignment submitted on time`,
      metadata: {
        assignmentId: assignment._id,
        subject: assignment.subject
      }
    });

    return ApiResponse.success(assignment, 'Assignment submitted successfully').send(res);
  } catch (error) {
    console.error('Error submitting assignment:', error);
    return ApiResponse.internalServerError('Failed to submit assignment').send(res);
  }
};

module.exports = {
  getStudentAssignments,
  getStudentAttendance,
  getStudentGrades,
  getLatestGrade,
  getStudentGPA,
  getStudentActivities,
  getStudentLibraryResources,
  submitAssignment
};
