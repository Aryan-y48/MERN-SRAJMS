const express = require('express');
const router = express.Router();
const assignmentController = require('../controllers/assignment.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Assignment routes (protected)
router.post('/', authMiddleware, assignmentController.createAssignment);
router.get('/', authMiddleware, assignmentController.getAllAssignments);
router.get('/:id', authMiddleware, assignmentController.getAssignmentDetails);
router.patch('/:id', authMiddleware, assignmentController.updateAssignment);
router.delete('/:id', authMiddleware, assignmentController.deleteAssignment);

module.exports = router;
