const {
  getAiStatus,
  explainTopic,
  summarizeNote,
  generateQuizQuestions,
} = require('../services/geminiService');

/**
 * @desc    Check whether GEMINI_API_KEY is configured on the server
 * @route   GET /api/ai/status
 * @access  Private
 */
function checkAiStatus(req, res) {
  res.json(getAiStatus());
}

/**
 * @desc    Ask Gemini to explain a topic or student question
 * @route   POST /api/ai/explain
 * @access  Private
 */
async function handleExplainTopic(req, res, next) {
  try {
    const { prompt, subject, difficulty } = req.body;

    if (!prompt || !prompt.trim()) {
      res.status(400);
      throw new Error('Please enter a topic or question for Learning Buddy.');
    }

    const result = await explainTopic({
      prompt: prompt.trim(),
      subject: subject || 'General',
      difficulty: difficulty || 'Beginner',
    });

    res.json(result);
  } catch (error) {
    if (error.statusCode) res.status(error.statusCode);
    next(error);
  }
}

/**
 * @desc    Summarize a student note using Gemini
 * @route   POST /api/ai/summarize
 * @access  Private
 */
async function handleSummarizeNote(req, res, next) {
  try {
    const { title, content } = req.body;

    if (!content || !content.trim()) {
      res.status(400);
      throw new Error('Note content is required to generate a summary.');
    }

    const result = await summarizeNote({
      title: title || 'Study Note',
      content: content.trim(),
    });

    res.json(result);
  } catch (error) {
    if (error.statusCode) res.status(error.statusCode);
    next(error);
  }
}

/**
 * @desc    Generate MCQ quiz questions for a subject and topic using Gemini
 * @route   POST /api/ai/quiz
 * @access  Private
 */
async function handleGenerateQuiz(req, res, next) {
  try {
    const { subject, topic, difficulty, count } = req.body;

    if (!topic || !topic.trim()) {
      res.status(400);
      throw new Error('Please provide a topic to generate quiz questions.');
    }

    const result = await generateQuizQuestions({
      subject: subject || 'General',
      topic: topic.trim(),
      difficulty: difficulty || 'Beginner',
      count,
    });

    res.json(result);
  } catch (error) {
    if (error.statusCode) res.status(error.statusCode);
    next(error);
  }
}

module.exports = {
  checkAiStatus,
  handleExplainTopic,
  handleSummarizeNote,
  handleGenerateQuiz,
};
