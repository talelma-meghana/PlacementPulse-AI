import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth.js';

export default function Login() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: 'admin@placementpulse.ai', password: 'password123' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(form);
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to sign in. Check backend and credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Sign in">
      <form className="space-y-4" onSubmit={submit}>
        <Input label="Email" type="email" value={form.email} onChange={(email) => setForm({ ...form, email })} />
        <Input label="Password" type="password" value={form.password} onChange={(password) => setForm({ ...form, password })} />
        {error ? <p className="rounded-md bg-rose-50 p-3 text-sm text-rose-700">{error}</p> : null}
        <button className="w-full rounded-md bg-teal-600 px-4 py-3 font-semibold text-white" disabled={loading}>
          {loading ? 'Signing in...' : 'Login'}
        </button>
        <p className="text-center text-sm text-slate-600">
          New user? <Link className="font-semibold text-teal-700" to="/register">Create account</Link>
        </p>
      </form>
    </AuthShell>
  );
}

function AuthShell({ title, children }) {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-4">
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-950">PlacementPulse AI</h1>
        <p className="mb-6 mt-2 text-slate-600">{title} to continue.</p>
        {children}
      </section>
    </main>
  );
}

function Input({ label, value, onChange, type = 'text' }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <input className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-teal-600" type={type} value={value} onChange={(event) => onChange(event.target.value)} required />
    </label>
  );
}
