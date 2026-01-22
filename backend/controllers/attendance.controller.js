const ApiResponse = require('../utils/ApiResponse');
const Attendance = require('../models/attendance.model');
const Student = require('../models/details/student-details.model');

// Mark attendance
const markAttendance = async (req, res) => {
  try {
    console.log('=== MARK ATTENDANCE API CALLED ===');
    console.log('Request body:', req.body);
    console.log('User ID:', req.userId);
    
    const { studentId, subject, status, remarks, classTime, semester } = req.body;
    const facultyId = req.userId; // Fixed: was req.user.id
    const date = new Date().setHours(0, 0, 0, 0); // Start of day

    console.log('Marking attendance:', { studentId, subject, status, facultyId });

    // Check if attendance already marked for this student, subject, and date
    const existingAttendance = await Attendance.findOne({
      studentId,
      subject,
      date: new Date(date)
    });

    if (existingAttendance) {
      console.log('Attendance already marked for this student');
      return ApiResponse.badRequest('Attendance already marked for this student').send(res);
    }

    const attendance = new Attendance({
      studentId,
      subject,
      faculty: facultyId,
      date: new Date(date),
      status,
      remarks,
      classTime,
      semester
    });

    await attendance.save();
    console.log('Attendance saved successfully:', attendance);

    // Log activity
    const Activity = require('../models/activity.model');
    await Activity.create({
      studentId,
      type: 'attendance',
      title: `Attendance Marked: ${status}`,
      description: `Attendance marked as ${status} for ${classTime || 'class'}`,
      metadata: {
        subject,
        status,
        classTime
      }
    });

    return ApiResponse.success(attendance, 'Attendance marked successfully').send(res);
  } catch (error) {
    console.error('=== MARK ATTENDANCE BACKEND ERROR ===');
    console.error('Error details:', error);
    console.error('Error stack:', error.stack);
    return ApiResponse.internalServerError('Failed to mark attendance').send(res);
  }
};

// Get student attendance
const getStudentAttendance = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { startDate, endDate, subject } = req.query;

    const filter = { studentId };
    
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }
    
    if (subject) filter.subject = subject;

    const attendance = await Attendance.find(filter)
      .populate('subject', 'name code')
      .populate('faculty', 'firstName lastName')
      .sort({ date: -1 });

    return ApiResponse.success(attendance, 'Student attendance retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching student attendance:', error);
    return ApiResponse.internalServerError('Failed to fetch attendance').send(res);
  }
};

// Get attendance statistics
const getAttendanceStats = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { semester } = req.query;

    const filter = { studentId };
    if (semester) filter.semester = semester;

    const attendance = await Attendance.find(filter);
    
    const totalClasses = attendance.length;
    const presentClasses = attendance.filter(a => a.status === 'present').length;
    const lateClasses = attendance.filter(a => a.status === 'late').length;
    const excusedClasses = attendance.filter(a => a.status === 'excused').length;
    const absentClasses = attendance.filter(a => a.status === 'absent').length;

    const percentage = totalClasses > 0 ? Math.round((presentClasses / totalClasses) * 100) : 0;

    const stats = {
      percentage,
      presentDays: presentClasses,
      lateDays: lateClasses,
      excusedDays: excusedClasses,
      absentDays: absentClasses,
      totalDays: totalClasses,
      attendanceByMonth: calculateMonthlyAttendance(attendance)
    };

    return ApiResponse.success(stats, 'Attendance statistics retrieved successfully').send(res);
  } catch (error) {
    console.error('Error calculating attendance stats:', error);
    return ApiResponse.internalServerError('Failed to calculate attendance statistics').send(res);
  }
};

// Get class attendance
const getClassAttendance = async (req, res) => {
  try {
    const { classId } = req.params;
    const { date, subject } = req.query;

    const filter = {};
    if (date) filter.date = new Date(date);
    if (subject) filter.subject = subject;

    // For class attendance, we need to get all students in the class
    // This is a simplified version - in real implementation, you'd filter by actual class
    const attendance = await Attendance.find(filter)
      .populate('studentId', 'firstName lastName studentId')
      .populate('subject', 'name code')
      .sort({ studentId: 1 });

    return ApiResponse.success(attendance, 'Class attendance retrieved successfully').send(res);
  } catch (error) {
    console.error('Error fetching class attendance:', error);
    return ApiResponse.internalServerError('Failed to fetch class attendance').send(res);
  }
};

// Get attendance report
const getAttendanceReport = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { startDate, endDate, format = 'detailed' } = req.query;

    const filter = { studentId };
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const attendance = await Attendance.find(filter)
      .populate('subject', 'name code')
      .sort({ date: -1 });

    if (format === 'summary') {
      const summary = generateAttendanceSummary(attendance);
      return ApiResponse.success(summary, 'Attendance summary generated successfully').send(res);
    }

    return ApiResponse.success(attendance, 'Attendance report generated successfully').send(res);
  } catch (error) {
    console.error('Error generating attendance report:', error);
    return ApiResponse.internalServerError('Failed to generate attendance report').send(res);
  }
};

// Helper functions
const calculateMonthlyAttendance = (attendance) => {
  const monthlyData = {};
  
  attendance.forEach(record => {
    const month = new Date(record.date).toLocaleString('default', { month: 'short', year: 'numeric' });
    
    if (!monthlyData[month]) {
      monthlyData[month] = { total: 0, present: 0, percentage: 0 };
    }
    
    monthlyData[month].total++;
    if (record.status === 'present') {
      monthlyData[month].present++;
    }
  });

  // Calculate percentages
  Object.keys(monthlyData).forEach(month => {
    const data = monthlyData[month];
    data.percentage = data.total > 0 ? Math.round((data.present / data.total) * 100) : 0;
  });

  return monthlyData;
};

const generateAttendanceSummary = (attendance) => {
  const total = attendance.length;
  const present = attendance.filter(a => a.status === 'present').length;
  const absent = attendance.filter(a => a.status === 'absent').length;
  const late = attendance.filter(a => a.status === 'late').length;
  const excused = attendance.filter(a => a.status === 'excused').length;

  return {
    summary: {
      total,
      present,
      absent,
      late,
      excused,
      percentage: total > 0 ? Math.round((present / total) * 100) : 0
    },
    bySubject: calculateAttendanceBySubject(attendance),
    byStatus: {
      present: (present / total) * 100,
      absent: (absent / total) * 100,
      late: (late / total) * 100,
      excused: (excused / total) * 100
    }
  };
};

const calculateAttendanceBySubject = (attendance) => {
  const subjectData = {};
  
  attendance.forEach(record => {
    const subjectName = record.subject?.name || 'Unknown';
    
    if (!subjectData[subjectName]) {
      subjectData[subjectName] = { total: 0, present: 0, percentage: 0 };
    }
    
    subjectData[subjectName].total++;
    if (record.status === 'present') {
      subjectData[subjectName].present++;
    }
  });

  Object.keys(subjectData).forEach(subject => {
    const data = subjectData[subject];
    data.percentage = data.total > 0 ? Math.round((data.present / data.total) * 100) : 0;
  });

  return subjectData;
};

// Get faculty attendance data
const getFacultyAttendance = async (req, res) => {
  try {
    console.log('=== GET FACULTY ATTENDANCE API CALLED ===');
    console.log('User ID:', req.userId);
    console.log('Request user object:', req.user);
    console.log('Request userId:', req.userId);
    
    // For now, return mock data to get the frontend working
    const mockData = [
      {
        id: '1',
        firstName: 'John',
        lastName: 'Smith',
        studentId: 'STU001',
        rollNumber: 'STU001',
        email: 'john@example.com',
        subject: 'Mathematics',
        totalClasses: 30,
        presentClasses: 28,
        absentClasses: 2,
        lateClasses: 0,
        attendanceRate: 93,
        lastUpdated: '2024-01-15'
      },
      {
        id: '2',
        firstName: 'Emily',
        lastName: 'Johnson',
        studentId: 'STU002',
        rollNumber: 'STU002',
        email: 'emily@example.com',
        subject: 'Physics',
        totalClasses: 30,
        presentClasses: 25,
        absentClasses: 3,
        lateClasses: 2,
        attendanceRate: 83,
        lastUpdated: '2024-01-15'
      },
      {
        id: '3',
        firstName: 'Michael',
        lastName: 'Brown',
        studentId: 'STU003',
        rollNumber: 'STU003',
        email: 'michael@example.com',
        subject: 'Chemistry',
        totalClasses: 30,
        presentClasses: 20,
        absentClasses: 8,
        lateClasses: 2,
        attendanceRate: 67,
        lastUpdated: '2024-01-15'
      },
      {
        id: '4',
        firstName: 'Sarah',
        lastName: 'Davis',
        studentId: 'STU004',
        rollNumber: 'STU004',
        email: 'sarah@example.com',
        subject: 'English',
        totalClasses: 30,
        presentClasses: 29,
        absentClasses: 1,
        lateClasses: 0,
        attendanceRate: 97,
        lastUpdated: '2024-01-15'
      },
      {
        id: '5',
        firstName: 'David',
        lastName: 'Wilson',
        studentId: 'STU005',
        rollNumber: 'STU005',
        email: 'david@example.com',
        subject: 'Computer Science',
        totalClasses: 30,
        presentClasses: 27,
        absentClasses: 2,
        lateClasses: 1,
        attendanceRate: 90,
        lastUpdated: '2024-01-15'
      }
    ];
    
    console.log('Returning mock data with', mockData.length, 'students');
    return ApiResponse.success(mockData, 'Faculty attendance data retrieved successfully').send(res);
    
  } catch (error) {
    console.error('=== BACKEND ERROR ===');
    console.error('Error details:', error);
    console.error('Error stack:', error.stack);
    
    return ApiResponse.internalServerError('Failed to fetch attendance data: ' + error.message).send(res);
  }
};

// Test endpoint for debugging
const testAttendance = async (req, res) => {
  try {
    console.log('=== TEST ATTENDANCE API CALLED ===');
    console.log('User:', req.user);
    console.log('Headers:', req.headers);
    
    return ApiResponse.success({
      message: 'Test endpoint working',
      timestamp: new Date().toISOString(),
      user: req.user ? 'Authenticated' : 'Not authenticated'
    }, 'Test endpoint successful').send(res);
  } catch (error) {
    console.error('Test endpoint error:', error);
    return ApiResponse.internalServerError('Test endpoint failed').send(res);
  }
};

module.exports = {
  markAttendance,
  getStudentAttendance,
  getAttendanceStats,
  getClassAttendance,
  getAttendanceReport,
  getFacultyAttendance,
  testAttendance
};
