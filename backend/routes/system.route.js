const express = require('express');
const router = express.Router();
const systemController = require('../controllers/system.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Get system statistics (protected route)
router.get('/stats', authMiddleware, systemController.getSystemStats);

// Get detailed system information (protected route)
router.get('/info', authMiddleware, systemController.getSystemInfo);

module.exports = router;
