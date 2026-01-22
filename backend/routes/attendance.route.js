const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendance.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Attendance routes (protected)
router.post('/mark', authMiddleware, attendanceController.markAttendance);
router.get('/student/:studentId', authMiddleware, attendanceController.getStudentAttendance);
router.get('/student/:studentId/stats', authMiddleware, attendanceController.getAttendanceStats);
router.get('/class/:classId', authMiddleware, attendanceController.getClassAttendance);
router.get('/student/:studentId/report', authMiddleware, attendanceController.getAttendanceReport);
router.get('/faculty', authMiddleware, attendanceController.getFacultyAttendance);
router.get('/test', authMiddleware, attendanceController.testAttendance);

module.exports = router;
