/**
 * Reusable SaaS metric card used across Dashboard and Progress pages.
 */
export default function StatCard({ title, value, subtitle, icon: Icon, accent = 'blue' }) {
  const accentStyles = {
    blue: 'from-blue-500/10 to-blue-600/10 text-blue-600 dark:text-blue-400',
    purple: 'from-purple-500/10 to-purple-600/10 text-purple-600 dark:text-purple-400',
    emerald: 'from-emerald-500/10 to-emerald-600/10 text-emerald-600 dark:text-emerald-400',
    amber: 'from-amber-500/10 to-amber-600/10 text-amber-600 dark:text-amber-400',
  };

  return (
    <div className="card group hover:border-blue-200 dark:hover:border-slate-700">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {value}
          </p>
          {subtitle && (
            <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{subtitle}</p>
          )}
        </div>
        {Icon && (
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${accentStyles[accent] || accentStyles.blue}`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  );
}
