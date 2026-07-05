import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-4">
      <section className="max-w-md text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">404</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">Page not found</h1>
        <p className="mt-3 text-slate-600">The page you requested does not exist in PlacementPulse AI.</p>
        <Link className="mt-6 inline-block rounded-md bg-teal-600 px-4 py-3 font-semibold text-white" to="/dashboard">Back to dashboard</Link>
      </section>
    </main>
  );
}
