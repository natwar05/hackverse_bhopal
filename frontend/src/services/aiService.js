import api from './api';

export async function getAiStatus() {
  const { data } = await api.get('/ai/status');
  return data;
}

export async function explainWithGemini({ prompt, subject, difficulty }) {
  const { data } = await api.post('/ai/explain', { prompt, subject, difficulty });
  return data;
}

export async function summarizeNoteWithGemini({ title, content }) {
  const { data } = await api.post('/ai/summarize', { title, content });
  return data;
}

export async function generateQuizWithGemini({ subject, topic, difficulty, count }) {
  const { data } = await api.post('/ai/quiz', { subject, topic, difficulty, count });
  return data;
}
