import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { useAuth } from '../hooks/useAuth.js';

export default function Navbar({ darkMode, onOpenSidebar, onToggleDarkMode }) {
  const { user, logout } = useAuth();
  const displayName = user?.full_name?.trim() || user?.name?.trim() || user?.email || 'Placement Team';

  return (
    <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          aria-label="Open navigation"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-lg font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900 lg:hidden"
          onClick={onOpenSidebar}
          type="button"
        >
          =
        </button>
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Welcome back</p>
          <h1 className="whitespace-normal break-words text-lg font-bold leading-snug text-slate-950 dark:text-white sm:text-xl">
            {displayName}
          </h1>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <motion.button
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
          onClick={onToggleDarkMode}
          type="button"
        >
          {darkMode ? 'Light' : 'Dark'}
        </motion.button>
        <Link className="hidden rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900 sm:block" to="/profile">
          Profile
        </Link>
        <button className="rounded-xl bg-slate-950 px-3 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-slate-800 dark:bg-teal-600 dark:hover:bg-teal-500" onClick={logout} type="button">
          Logout
        </button>
      </div>
    </header>
  );
}
