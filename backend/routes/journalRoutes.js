const express = require("express");
const { 
  createJournal, 
  getMyJournals, 
  getAllJournals, 
  toggleComplete, 
  updateJournal, 
  deleteJournal 
} = require("../controllers/journalController.js");
const authMiddleware = require("../middlewares/auth.middleware.js");

const router = express.Router();

// Add debugging middleware
router.use((req, res, next) => {
  console.log(`=== JOURNAL ROUTE: ${req.method} ${req.path} ===`);
  next();
});

router.post("/", authMiddleware, (req, res) => {
  console.log('POST /journals route hit');
  createJournal(req, res);
});

router.get("/me", authMiddleware, (req, res) => {
  console.log('GET /journals/me route hit');
  getMyJournals(req, res);
});

router.get("/all", authMiddleware, getAllJournals);
router.patch("/:id", authMiddleware, toggleComplete);
router.put("/:id", authMiddleware, updateJournal);
router.delete("/:id", authMiddleware, deleteJournal);

module.exports = router;
