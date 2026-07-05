export default function LoadingState({ label = 'Loading' }) {
  return (
    <div className="grid min-h-52 place-items-center rounded-lg border border-slate-200 bg-white p-8 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-teal-600" />
      <p className="mt-3 text-sm font-medium">{label}</p>
    </div>
  );
}
