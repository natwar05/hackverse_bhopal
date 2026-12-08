import { NotebookPen } from 'lucide-react';
import EmptyState from '../components/EmptyState';

/**
 * My Notes section shell (connected to MongoDB CRUD endpoints in Phase 4).
 */
export default function NotesPage() {
  return (
    <EmptyState
      icon={NotebookPen}
      title="My Notes Ready for Phase 4"
      description="Here you will create, edit, search, and organize personal study notes by subject, saved securely to your MongoDB account."
    />
  );
}
