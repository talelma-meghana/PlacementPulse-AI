import { motion } from 'framer-motion';

export default function MetricCard({ label, value, accent = 'teal' }) {
  const accentClass = {
    teal: 'border-l-teal-500',
    blue: 'border-l-sky-500',
    amber: 'border-l-amber-500',
    rose: 'border-l-rose-500',
  }[accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-lg border border-slate-200 border-l-4 ${accentClass} bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900`}
    >
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">{value}</p>
    </motion.div>
  );
}
