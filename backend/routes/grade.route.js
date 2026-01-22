const express = require('express');
const router = express.Router();
const gradeController = require('../controllers/grade.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Grade routes (protected)
router.post('/', authMiddleware, gradeController.createGrade);
router.get('/student/:studentId', authMiddleware, gradeController.getStudentGrades);
router.get('/student/:studentId/latest', authMiddleware, gradeController.getLatestGrade);
router.get('/student/:studentId/gpa', authMiddleware, gradeController.getStudentGPA);
router.get('/student/:studentId/report', authMiddleware, gradeController.getGradeReport);
router.get('/exam/:examId', authMiddleware, gradeController.getExamGrades);
router.patch('/:id', authMiddleware, gradeController.updateGrade);

module.exports = router;
