import { useEffect, useState } from 'react';
import { Loader2, Send, Sparkles } from 'lucide-react';
import Alert from './Alert';
import { explainWithGemini, getAiStatus } from '../services/aiService';
import { getErrorMessage } from '../services/api';

const SUBJECT_OPTIONS = ['General', 'JavaScript', 'React', 'Node.js & Express', 'MongoDB', 'CSS'];
const DIFFICULTY_OPTIONS = ['Beginner', 'Intermediate', 'Advanced'];
const SAMPLE_PROMPTS = [
  'Explain JavaScript async/await in simple words',
  'How does JWT authentication work?',
  'Difference between React props and state',
];

/**
 * Interactive AI Study Buddy powered by the backend Gemini API (/api/ai/explain).
 */
export default function AiStudyBuddy() {
  const [status, setStatus] = useState({ checked: false, configured: false, model: '' });
  const [subject, setSubject] = useState('JavaScript');
  const [difficulty, setDifficulty] = useState('Beginner');
  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState('');
  const [usedModel, setUsedModel] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getAiStatus()
      .then((data) => {
        if (active) setStatus({ checked: true, ...data });
      })
      .catch(() => {
        if (active) setStatus({ checked: true, configured: false, model: '' });
      });
    return () => {
      active = false;
    };
  }, []);

  const handleAsk = async (e, customPrompt) => {
    if (e) e.preventDefault();
    const query = (customPrompt ?? prompt).trim();
    setError('');

    if (!query) {
      setError('Please enter a topic or question to ask Gemini.');
      return;
    }

    if (customPrompt) {
      setPrompt(customPrompt);
    }

    try {
      setLoading(true);
      const data = await explainWithGemini({ prompt: query, subject, difficulty });
      setAnswer(data.answer);
      setUsedModel(data.model);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to get a response from Gemini.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              AI Study Buddy (Gemini)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ask any difficult topic and get a structured, student-friendly explanation
            </p>
          </div>
        </div>

        {status.checked && (
          <span
            className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${
              status.configured
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
            }`}
          >
            {status.configured
              ? `Connected (${status.model})`
              : 'Add GEMINI_API_KEY in backend/.env'}
          </span>
        )}
      </div>

      <Alert type="error" message={error} />

      <form onSubmit={handleAsk} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="ai-subject"
              className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
            >
              Subject
            </label>
            <select
              id="ai-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {SUBJECT_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="ai-difficulty"
              className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
            >
              Difficulty Level
            </label>
            <select
              id="ai-difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {DIFFICULTY_OPTIONS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Explain how React hooks work with a simple example..."
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          <button type="submit" disabled={loading} className="btn-primary shrink-0">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Thinking...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" /> Ask Gemini
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Try asking:</span>
          {SAMPLE_PROMPTS.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => handleAsk(null, sample)}
              disabled={loading}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-purple-500 dark:hover:text-purple-300"
            >
              {sample}
            </button>
          ))}
        </div>
      </form>

      {answer && (
        <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/60 to-purple-50/50 p-5 dark:border-slate-700 dark:from-slate-800/80 dark:to-slate-800/60">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-blue-700 dark:text-purple-300">
            <span>Gemini Explanation</span>
            {usedModel && <span>{usedModel}</span>}
          </div>
          <div className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800 dark:text-slate-100">
            {answer}
          </div>
        </div>
      )}
    </section>
  );
}
