import { Link } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth.js';

export default function Navbar({ darkMode, onToggleDarkMode }) {
  const { user, logout } = useAuth();

  return (
    <header className="flex min-h-16 items-center justify-between border-b border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-950 sm:px-6">
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400">Welcome back</p>
        <h1 className="text-lg font-semibold text-slate-950 dark:text-white">{user?.full_name || 'Placement Team'}</h1>
      </div>
      <div className="flex items-center gap-2">
        <button className="rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200" onClick={onToggleDarkMode}>
          {darkMode ? 'Light' : 'Dark'}
        </button>
        <Link className="hidden rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200 sm:block" to="/profile">
          Profile
        </Link>
        <button className="rounded-md bg-slate-950 px-3 py-2 text-sm font-semibold text-white dark:bg-teal-600" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
}
