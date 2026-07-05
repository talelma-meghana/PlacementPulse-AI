import { useAuth } from '../hooks/useAuth.js';

export default function Profile() {
  const { user } = useAuth();
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-950 dark:text-white">Profile</h1>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        <Info label="Name" value={user?.full_name} />
        <Info label="Email" value={user?.email} />
        <Info label="Role" value={user?.role} />
        <Info label="User ID" value={user?.user_id} />
      </dl>
    </section>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-md bg-slate-50 p-4 dark:bg-slate-950">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="mt-1 font-semibold text-slate-950 dark:text-white">{value || '-'}</dd>
    </div>
  );
}
