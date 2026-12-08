import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const pageTitles = {
  '/': 'Dashboard',
  '/learn': 'Learn',
  '/notes': 'My Notes',
  '/quizzes': 'Quizzes',
  '/progress': 'My Progress',
  '/profile': 'Profile',
};

/**
 * Shared shell for all authenticated student pages:
 * Left Sidebar + Top Navbar + Main scrollable page content.
 */
export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();
  const title = pageTitles[pathname] || 'Learning Buddy';

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar title={title} onOpenSidebar={() => setSidebarOpen(true)} />

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
