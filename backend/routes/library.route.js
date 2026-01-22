const express = require('express');
const router = express.Router();
const libraryController = require('../controllers/library.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Library routes (protected)
router.post('/', authMiddleware, libraryController.addResource);
router.get('/', authMiddleware, libraryController.getAllResources);
router.get('/available', authMiddleware, libraryController.getAvailableBooks);
router.get('/search', authMiddleware, libraryController.searchBooks);
router.get('/:id', authMiddleware, libraryController.getBookDetails);
router.post('/:id/borrow', authMiddleware, libraryController.borrowBook);
router.post('/:id/return', authMiddleware, libraryController.returnBook);
router.get('/borrowed/:studentId', authMiddleware, libraryController.getBorrowedBooks);

module.exports = router;
