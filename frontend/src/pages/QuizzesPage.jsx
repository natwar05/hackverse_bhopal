import { HelpCircle } from 'lucide-react';
import EmptyState from '../components/EmptyState';

/**
 * Quizzes section shell (interactive MCQ quizzes & history built in Phase 5).
 */
export default function QuizzesPage() {
  return (
    <EmptyState
      icon={HelpCircle}
      title="Interactive Quizzes Ready for Phase 5"
      description="Here you will pick a subject and topic, answer timed multiple-choice questions, view answer explanations, and track your quiz history."
    />
  );
}
