const { GoogleGenAI } = require('@google/genai');

const DEFAULT_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

/**
 * Returns an initialized GoogleGenAI client using GEMINI_API_KEY from .env.
 * Throws a clear 503 error if the API key has not been configured yet.
 */
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    const error = new Error(
      'Gemini API key is not configured. Add GEMINI_API_KEY to backend/.env and restart the server.'
    );
    error.statusCode = 503;
    throw error;
  }

  return new GoogleGenAI({ apiKey });
}

function getAiStatus() {
  return {
    configured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    model: process.env.GEMINI_MODEL || DEFAULT_MODEL,
  };
}

async function requestGemini(runRequest) {
  try {
    return await runRequest();
  } catch (cause) {
    const details = `${cause?.message || ''} ${cause?.cause?.message || ''}`;
    if (/unable to make request|fetch failed|failed to fetch|econnreset/i.test(details)) {
      const error = new Error(
        'Gemini could not be reached. Check that this computer has internet access and that the Gemini API is available, then try again.'
      );
      error.statusCode = 503;
      error.cause = cause;
      throw error;
    }
    throw cause;
  }
}

/**
 * Explains a study topic or question in beginner-friendly structured language
 * using the Gemini Interactions API.
 */
async function explainTopic({ prompt, subject = 'General', difficulty = 'Beginner' }) {
  const ai = getGeminiClient();
  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;

  const systemInstruction = [
    'You are Learning Buddy, a friendly, patient tutor for students.',
    `Tailor your explanation to a ${difficulty} level learner studying ${subject}.`,
    'Structure every reply clearly with:',
    '1. Simple Explanation',
    '2. Key Concepts (bullet points)',
    '3. Practical Example',
    '4. Quick Summary',
  ].join('\n');

  const interaction = await requestGemini(() => ai.interactions.create({
    model,
    input: prompt,
    system_instruction: systemInstruction,
  }));

  return {
    answer: interaction.output_text || 'No response generated.',
    model,
  };
}

/**
 * Summarizes a student's personal study note into concise bullet takeaways.
 */
async function summarizeNote({ title = 'Study Note', content }) {
  const ai = getGeminiClient();
  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;

  const interaction = await requestGemini(() => ai.interactions.create({
    model,
    input: `Summarize these student notes titled "${title}" into a short overview and 3-5 key revision bullet points:\n\n${content}`,
  }));

  return {
    summary: interaction.output_text || 'No summary generated.',
    model,
  };
}

/**
 * Generates structured multiple-choice quiz questions in JSON format.
 */
async function generateQuizQuestions({
  subject = 'General',
  topic,
  difficulty = 'Beginner',
  count = 5,
}) {
  const ai = getGeminiClient();
  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const safeCount = Math.min(Math.max(Number(count) || 5, 1), 10);

  const prompt = `Create ${safeCount} multiple-choice quiz questions about "${topic}" in "${subject}" at a "${difficulty}" level.
Each question must have 4 answer options, the zero-based index (0-3) of the one correct answer, and a short explanation.`;

  const interaction = await requestGemini(() => ai.interactions.create({
    model,
    input: prompt,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            question: { type: 'string' },
            options: {
              type: 'array',
              items: { type: 'string' },
            },
            correctIndex: { type: 'integer' },
            explanation: { type: 'string' },
          },
          required: ['question', 'options', 'correctIndex', 'explanation'],
        },
      },
    },
  }));

  let questions;
  try {
    questions = JSON.parse(interaction.output_text);
  } catch {
    throw new Error('Gemini returned an unexpected quiz format. Please try again.');
  }

  return {
    questions,
    model,
  };
}

module.exports = {
  getAiStatus,
  explainTopic,
  summarizeNote,
  generateQuizQuestions,
};
