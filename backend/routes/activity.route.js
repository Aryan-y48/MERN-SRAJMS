const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activity.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Activity routes (protected)
router.post('/', authMiddleware, activityController.createActivity);
router.get('/', authMiddleware, activityController.getAllActivities);
router.get('/student/:studentId', authMiddleware, activityController.getStudentActivities);
router.get('/type/:type', authMiddleware, activityController.getActivitiesByType);
router.patch('/:id/read', authMiddleware, activityController.markAsRead);

module.exports = router;
