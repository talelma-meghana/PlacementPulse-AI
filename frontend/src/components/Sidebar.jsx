import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const links = [
  ['Dashboard', '/dashboard', 'DB'],
  ['Students', '/students', 'ST'],
  ['Companies', '/companies', 'CO'],
  ['Drives', '/drives', 'DR'],
  ['Applications', '/applications', 'AP'],
  ['Offers', '/offers', 'OF'],
  ['Analytics', '/analytics', 'AN'],
  ['Reports', '/reports', 'RP'],
  ['Settings', '/settings', 'SE'],
];

export default function Sidebar({ collapsed = false, mobileOpen = false, onCloseMobile, onToggleCollapsed }) {
  return (
    <>
      {mobileOpen ? (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
          type="button"
        />
      ) : null}

      <motion.aside
        animate={{ width: collapsed ? 88 : 280 }}
        className={`fixed inset-y-0 left-0 z-50 flex shrink-0 flex-col border-r border-slate-200 bg-white shadow-2xl shadow-slate-950/10 transition-transform duration-300 dark:border-slate-800 dark:bg-slate-950 lg:sticky lg:z-0 lg:translate-x-0 lg:shadow-none ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      >
        <div className="flex min-h-20 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-600 text-sm font-black text-white shadow-lg shadow-teal-600/20">
              PP
            </div>
            {!collapsed ? (
              <div className="min-w-0">
                <p className="truncate text-base font-bold text-slate-950 dark:text-white">PlacementPulse AI</p>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.18em] text-teal-600 dark:text-teal-400">Admin Panel</p>
              </div>
            ) : null}
          </div>
          <button
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden rounded-lg border border-slate-200 px-2.5 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900 lg:block"
            onClick={onToggleCollapsed}
            type="button"
          >
            {collapsed ? '>' : '<'}
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {links.map(([label, href, badge]) => (
            <NavLink
              key={href}
              to={href}
              onClick={onCloseMobile}
              title={collapsed ? label : undefined}
              className={({ isActive }) => `group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                isActive
                  ? 'bg-teal-50 text-teal-700 shadow-sm dark:bg-teal-500/15 dark:text-teal-200'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white'
              }`}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-[11px] font-black text-slate-500 transition group-hover:bg-white group-hover:text-teal-700 dark:bg-slate-900 dark:text-slate-400 dark:group-hover:bg-slate-800 dark:group-hover:text-teal-200">
                {badge}
              </span>
              {!collapsed ? <span className="truncate">{label}</span> : null}
            </NavLink>
          ))}
        </nav>

        {!collapsed ? (
          <div className="m-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900 dark:border-teal-500/20 dark:bg-teal-500/10 dark:text-teal-100">
            <p className="font-bold">Deployment checklist</p>
            <p className="mt-1 text-xs leading-5 text-teal-700 dark:text-teal-200/80">Dashboard, analytics, navigation, and responsiveness are ready for review.</p>
          </div>
        ) : null}
      </motion.aside>
    </>
  );
}
