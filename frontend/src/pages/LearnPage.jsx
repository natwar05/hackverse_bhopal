import { BookOpen } from 'lucide-react';
import AiStudyBuddy from '../components/AiStudyBuddy';
import EmptyState from '../components/EmptyState';

/**
 * Learn section: includes the Gemini-powered AI Study Buddy right now,
 * and will add structured MongoDB Subjects, Chapters, and Topics in Phase 3.
 */
export default function LearnPage() {
  return (
    <div className="space-y-6">
      <AiStudyBuddy />

      <EmptyState
        icon={BookOpen}
        title="Structured Subjects & Chapters Coming in Phase 3"
        description="While you can already ask Gemini about any topic above, Phase 3 will add curated subjects, chapter lists, saved bookmarks, and completed-topic tracking."
      />
    </div>
  );
}
