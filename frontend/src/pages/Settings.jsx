export default function Settings() {
  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-950 dark:text-white">Settings</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">Environment and account preferences for the MVP console.</p>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-medium text-slate-500">API Base URL</p>
        <p className="mt-2 break-all font-semibold text-slate-950 dark:text-white">{import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1'}</p>
      </div>
    </section>
  );
}
