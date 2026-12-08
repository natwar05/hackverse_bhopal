import { BarChart3 } from 'lucide-react';
import EmptyState from '../components/EmptyState';

/**
 * My Progress analytics shell (charts, streaks, and subject breakdowns in Phase 5).
 */
export default function ProgressPage() {
  return (
    <EmptyState
      icon={BarChart3}
      title="My Progress Analytics Ready for Phase 5"
      description="Here you will view your learning streak, study hours, subject-wise progress bars, and weekly performance charts."
    />
  );
}
