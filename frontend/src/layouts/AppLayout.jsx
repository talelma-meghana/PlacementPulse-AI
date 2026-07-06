import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';

import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';

export default function AppLayout() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('placementpulse_theme') === 'dark');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('placementpulse_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-950 dark:bg-slate-950 dark:text-white">
      <Sidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onToggleCollapsed={() => setSidebarCollapsed((value) => !value)}
      />
      <div className="min-w-0 flex-1">
        <Navbar
          darkMode={darkMode}
          onOpenSidebar={() => setMobileSidebarOpen(true)}
          onToggleDarkMode={() => setDarkMode((value) => !value)}
        />
        <main className="mx-auto max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
}
