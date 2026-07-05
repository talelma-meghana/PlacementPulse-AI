import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';

import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';

export default function AppLayout() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('placementpulse_theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('placementpulse_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-900">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Navbar darkMode={darkMode} onToggleDarkMode={() => setDarkMode((value) => !value)} />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
