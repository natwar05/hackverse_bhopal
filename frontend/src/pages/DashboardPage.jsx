import { Link } from 'react-router-dom';
import {
  BookCheck,
  NotebookPen,
  Trophy,
  Target,
  ArrowRight,
  Flame,
  Clock,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import { useAuth } from '../hooks/useAuth';

/**
 * Student Dashboard (Phase 1 UI Shell).
 * In Phase 3 & Phase 5, these metrics will dynamically load from MongoDB.
 */
export default function DashboardPage() {
  const { user } = useAuth();

  const recentTopics = [
    { id: 1, title: 'React Components & Props', subject: 'Web Development', progress: 100 },
    { id: 2, title: 'JavaScript Promises & Async/Await', subject: 'JavaScript', progress: 75 },
    { id: 3, title: 'MongoDB Document Modeling', subject: 'Databases', progress: 40 },
  ];

  const dailyGoals = [
    { id: 1, label: 'Complete 2 learning topics', done: true },
    { id: 2, label: 'Write summary notes for today', done: true },
    { id: 3, label: 'Score 80%+ on a practice quiz', done: false },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-6 text-white shadow-md sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Flame className="h-3.5 w-3.5 text-amber-300" /> Phase 1 Preview Shell
            </span>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Welcome back, {user?.name || 'Student'}!
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-blue-100">
              Your Learning Buddy workspace is ready. Track topics, organize notes, and test your
              understanding step by step.
            </p>
          </div>
          <Link
            to="/learn"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50"
          >
            Continue Learning <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Top KPI Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Topics Completed"
          value="12 / 24"
          subtitle="50% curriculum progress"
          icon={BookCheck}
          accent="blue"
        />
        <StatCard
          title="Notes Created"
          value="8"
          subtitle="Across 3 subjects"
          icon={NotebookPen}
          accent="purple"
        />
        <StatCard
          title="Quizzes Attempted"
          value="5"
          subtitle="Last attempt: 2 days ago"
          icon={Target}
          accent="emerald"
        />
        <StatCard
          title="Average Quiz Score"
          value="86%"
          subtitle="Strong consistency"
          icon={Trophy}
          accent="amber"
        />
      </section>

      {/* Overall Progress & Daily Goals */}
      <section className="grid gap-6 lg:grid-cols-3">
        {/* Recent & Continue Learning */}
        <div className="card space-y-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Recently Studied Topics
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pick up right where you left off
              </p>
            </div>
            <Link
              to="/learn"
              className="text-sm font-semibold text-blue-600 hover:underline dark:text-purple-400"
            >
              View all
            </Link>
          </div>

          <div className="space-y-3">
            {recentTopics.map((topic) => (
              <div
                key={topic.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="text-xs font-semibold text-blue-600 dark:text-purple-400">
                    {topic.subject}
                  </span>
                  <h4 className="font-semibold text-slate-900 dark:text-white">{topic.title}</h4>
                </div>
                <div className="flex items-center gap-3 sm:w-44">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600"
                      style={{ width: `${topic.progress}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {topic.progress}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Learning Goals */}
        <div className="card flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Daily Learning Goals
              </h3>
              <Clock className="h-4 w-4 text-slate-400" />
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              2 of 3 targets completed today
            </p>

            <ul className="mt-4 space-y-3">
              {dailyGoals.map((goal) => (
                <li
                  key={goal.id}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 px-3.5 py-2.5 text-sm dark:border-slate-800"
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      goal.done
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                        : 'border border-slate-300 text-transparent dark:border-slate-600'
                    }`}
                  >
                    ✓
                  </span>
                  <span
                    className={
                      goal.done
                        ? 'text-slate-500 line-through dark:text-slate-400'
                        : 'font-medium text-slate-800 dark:text-slate-200'
                    }
                  >
                    {goal.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-600 dark:text-slate-300">Overall Course Progress</span>
              <span className="text-blue-600 dark:text-purple-400">50%</span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
