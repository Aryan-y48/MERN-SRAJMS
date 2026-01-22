const express = require('express');
const router = express.Router();
const studentController = require('../controllers/student.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const journalRouter = require('../routes/journalRoutes');

// Student-specific routes (protected)
router.get('/assignments/:studentId', authMiddleware, studentController.getStudentAssignments);
router.get('/attendance/:studentId', authMiddleware, studentController.getStudentAttendance);
router.get('/grades/:studentId', authMiddleware, studentController.getStudentGrades);
router.get('/grades/:studentId/latest', authMiddleware, studentController.getLatestGrade);
router.get('/grades/:studentId/gpa', authMiddleware, studentController.getStudentGPA);
router.get('/activities/:studentId', authMiddleware, studentController.getStudentActivities);
router.get('/library/:studentId', authMiddleware, studentController.getStudentLibraryResources);

// Assignment submission
router.post('/assignments/:assignmentId/submit', authMiddleware, studentController.submitAssignment);

// Journal routes
router.use('/journals', authMiddleware, journalRouter);

module.exports = router;
