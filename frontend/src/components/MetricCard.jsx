import { motion } from 'framer-motion';

const accents = {
  teal: 'from-teal-500 to-emerald-500 text-teal-700 dark:text-teal-200',
  blue: 'from-sky-500 to-blue-600 text-sky-700 dark:text-sky-200',
  amber: 'from-amber-400 to-orange-500 text-amber-700 dark:text-amber-200',
  rose: 'from-rose-500 to-pink-600 text-rose-700 dark:text-rose-200',
  violet: 'from-violet-500 to-fuchsia-600 text-violet-700 dark:text-violet-200',
};

export default function MetricCard({ label, value, accent = 'teal', icon = 'PP', helper }) {
  const accentClass = accents[accent] || accents.teal;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22 }}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-950/5 transition hover:shadow-xl hover:shadow-slate-950/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-3 text-2xl font-black tracking-tight text-slate-950 dark:text-white">{value}</p>
        </div>
        <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${accentClass.split(' ').slice(0, 2).join(' ')} text-xs font-black text-white shadow-lg`}>
          {icon}
        </div>
      </div>
      {helper ? <p className={`mt-4 text-xs font-bold ${accentClass.split(' ').slice(2).join(' ')}`}>{helper}</p> : null}
    </motion.div>
  );
}
