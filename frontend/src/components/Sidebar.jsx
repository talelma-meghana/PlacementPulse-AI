import { NavLink } from 'react-router-dom';

const links = [
  ['Dashboard', '/dashboard'],
  ['Students', '/students'],
  ['Departments', '/departments'],
  ['Companies', '/companies'],
  ['Recruiters', '/recruiters'],
  ['Drives', '/drives'],
  ['Applications', '/applications'],
  ['Interviews', '/interviews'],
  ['Offers', '/offers'],
  ['Analytics', '/analytics'],
  ['Profile', '/profile'],
  ['Settings', '/settings'],
];

export default function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-slate-950">
      <div className="border-b border-slate-200 px-6 py-5 dark:border-slate-800">
        <p className="text-lg font-bold text-slate-950 dark:text-white">PlacementPulse AI</p>
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-teal-600">MVP Console</p>
      </div>
      <nav className="space-y-1 p-4">
        {links.map(([label, href]) => (
          <NavLink
            key={href}
            to={href}
            className={({ isActive }) => `block rounded-md px-3 py-2 text-sm font-medium ${
              isActive
                ? 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-200'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900'
            }`}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
