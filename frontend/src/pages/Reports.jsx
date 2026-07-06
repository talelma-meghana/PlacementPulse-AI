import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const reportCards = [
  ['Placement Summary', 'Department-wise placement percentage, accepted offers, and package performance.', '/analytics'],
  ['Drive Performance', 'Review scheduled, open, completed, and cancelled placement drives.', '/drives'],
  ['Application Funnel', 'Track submitted, shortlisted, selected, and withdrawn applications.', '/applications'],
];

export default function Reports() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-teal-600 dark:text-teal-300">Reports</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 dark:text-white">Reporting Center</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
          Jump into the operational views used to prepare placement reports and deployment review snapshots.
        </p>
      </div>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {reportCards.map(([title, description, href]) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20"
          >
            <h2 className="text-lg font-black text-slate-950 dark:text-white">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
            <Link className="mt-5 inline-flex rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-black text-white transition hover:bg-teal-500" to={href}>
              Open Report
            </Link>
          </motion.article>
        ))}
      </section>
    </div>
  );
}
