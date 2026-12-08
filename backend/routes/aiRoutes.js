const express = require('express');
const {
  checkAiStatus,
  handleExplainTopic,
  handleSummarizeNote,
  handleGenerateQuiz,
} = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// All Gemini AI endpoints require an authenticated student JWT
router.use(protect);

router.get('/status', checkAiStatus);
router.post('/explain', handleExplainTopic);
router.post('/summarize', handleSummarizeNote);
router.post('/quiz', handleGenerateQuiz);

module.exports = router;
