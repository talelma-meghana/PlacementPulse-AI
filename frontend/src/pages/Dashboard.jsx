import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import ChartPanel from '../components/ChartPanel.jsx';
import LoadingState from '../components/LoadingState.jsx';
import MetricCard from '../components/MetricCard.jsx';
import { api, unwrap } from '../services/api.js';
import { formatLpa, formatNumber, titleCase } from '../utils/format.js';

const chartColors = ['#0f766e', '#2563eb', '#d97706', '#e11d48', '#7c3aed'];

const statusStyles = {
  open: 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/20',
  scheduled: 'bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-500/10 dark:text-sky-200 dark:ring-sky-500/20',
  completed: 'bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-500/10 dark:text-violet-200 dark:ring-violet-500/20',
  closed: 'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700',
  submitted: 'bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-500/10 dark:text-sky-200 dark:ring-sky-500/20',
  shortlisted: 'bg-teal-50 text-teal-700 ring-teal-200 dark:bg-teal-500/10 dark:text-teal-200 dark:ring-teal-500/20',
  selected: 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/20',
  rejected: 'bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-200 dark:ring-rose-500/20',
  in_process: 'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-200 dark:ring-amber-500/20',
};

const formatDate = (value) => {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
};

export default function Dashboard() {
  const dashboard = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => unwrap(await api.get('/analytics/dashboard')),
  });

  const drives = useQuery({
    queryKey: ['dashboard-drives'],
    queryFn: async () => unwrap(await api.get('/drives', { params: { page: 1, limit: 5, sortBy: 'drive_date', sortOrder: 'DESC' } })),
  });

  const applications = useQuery({
    queryKey: ['dashboard-applications'],
    queryFn: async () => unwrap(await api.get('/applications', { params: { page: 1, limit: 5, sortBy: 'applied_at', sortOrder: 'DESC' } })),
  });

  if (dashboard.isLoading) return <LoadingState label="Loading dashboard" />;
  if (dashboard.error) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100">
        Dashboard data is unavailable. Start the backend and MySQL, then refresh.
      </div>
    );
  }

  const data = dashboard.data || {};
  const overview = data.overview || {};
  const monthlyOffers = data.monthlyHiring?.reduce((sum, row) => sum + Number(row.offers || 0), 0) || 0;
  const driveRows = drives.data?.data || [];
  const applicationRows = applications.data?.data || [];

  const kpis = [
    ['Placement Rate', `${overview.placement_percentage || 0}%`, 'teal', 'PR', `${formatNumber(overview.placed_students)} students placed`],
    ['Average Package', formatLpa(overview.average_package), 'blue', 'AVG', 'Accepted offers only'],
    ['Highest Package', formatLpa(overview.highest_package), 'amber', 'TOP', 'Best accepted offer'],
    ['Companies', formatNumber(overview.total_companies), 'violet', 'CO', 'Active recruiters'],
    ['Offers Accepted', formatNumber(overview.accepted_offers), 'rose', 'OF', `${formatNumber(monthlyOffers)} offers in trend`],
    ['Total Students', formatNumber(overview.total_students), 'teal', 'ST', 'Eligible student pool'],
  ];

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-950/5 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-teal-600 dark:text-teal-300">Placement command center</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white">Dashboard</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
              Track hiring progress, placement outcomes, live drives, and application movement from one responsive admin workspace.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <QuickAction to="/drives" label="Create Drive" />
            <QuickAction to="/applications" label="Review Applications" variant="secondary" />
            <QuickAction to="/analytics" label="Open Analytics" variant="ghost" />
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {kpis.map(([label, value, accent, icon, helper]) => (
          <MetricCard key={label} label={label} value={value} accent={accent} icon={icon} helper={helper} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <ChartPanel title="Hiring Trend" subtitle="Accepted offers by month" className="xl:col-span-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.monthlyHiring || []} margin={{ top: 10, right: 18, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="offersGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#0f766e" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#0f766e" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip content={<DashboardTooltip />} />
              <Area type="monotone" dataKey="offers" stroke="#0f766e" strokeWidth={3} fill="url(#offersGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartPanel>

        <ChartPanel title="Offer Status" subtitle="Acceptance pipeline">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data.offerAcceptance || []} dataKey="total" nameKey="offer_status" innerRadius={58} outerRadius={92} paddingAngle={3}>
                {data.offerAcceptance?.map((entry, index) => <Cell key={entry.offer_status} fill={chartColors[index % chartColors.length]} />)}
              </Pie>
              <Tooltip content={<DashboardTooltip />} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartPanel>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <ChartPanel title="Department Placement" subtitle="Placed students by department">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.departmentPlacement || []} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" vertical={false} />
              <XAxis dataKey="department_name" tickLine={false} axisLine={false} interval={0} tick={{ fontSize: 11 }} />
              <YAxis tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip content={<DashboardTooltip />} />
              <Bar dataKey="placed_students" fill="#2563eb" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartPanel>

        <ChartPanel title="Salary Distribution" subtitle="Accepted offers by LPA band">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.salaryDistribution || []} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" vertical={false} />
              <XAxis dataKey="bucket" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip content={<DashboardTooltip />} />
              <Bar dataKey="total" fill="#d97706" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartPanel>

        <ChartPanel title="Top Companies" subtitle="Accepted offer contribution">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={(data.companyHiring || []).slice(0, 6)} layout="vertical" margin={{ top: 10, right: 18, left: 8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" horizontal={false} />
              <XAxis type="number" tickLine={false} axisLine={false} allowDecimals={false} />
              <YAxis type="category" dataKey="company_name" width={92} tickLine={false} axisLine={false} tick={{ fontSize: 11 }} />
              <Tooltip content={<DashboardTooltip />} />
              <Bar dataKey="accepted_offers" fill="#7c3aed" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartPanel>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <DashboardTable
          title="Recent Placement Drives"
          subtitle="Latest scheduled and active hiring events"
          loading={drives.isLoading}
          error={drives.error}
          rows={driveRows}
          columns={[
            ['drive_title', 'Drive'],
            ['role_offered', 'Role'],
            ['package_lpa', 'Package', (value) => formatLpa(value)],
            ['drive_date', 'Date', formatDate],
            ['status', 'Status', (value) => <StatusBadge value={value} />],
          ]}
        />
        <DashboardTable
          title="Latest Applications"
          subtitle="Fresh application activity across drives"
          loading={applications.isLoading}
          error={applications.error}
          rows={applicationRows}
          columns={[
            ['application_id', 'Application'],
            ['student_id', 'Student'],
            ['drive_id', 'Drive'],
            ['status', 'Status', (value) => <StatusBadge value={value} />],
            ['applied_at', 'Applied', formatDate],
          ]}
        />
      </section>
    </div>
  );
}

function QuickAction({ to, label, variant = 'primary' }) {
  const styles = {
    primary: 'bg-teal-600 text-white hover:bg-teal-500 shadow-lg shadow-teal-600/20',
    secondary: 'bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200',
    ghost: 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800',
  };

  return (
    <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
      <Link className={`inline-flex rounded-xl px-4 py-2.5 text-sm font-black transition ${styles[variant]}`} to={to}>
        {label}
      </Link>
    </motion.div>
  );
}

function DashboardTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-xl dark:border-slate-700 dark:bg-slate-950">
      {label ? <p className="mb-1 font-bold text-slate-950 dark:text-white">{titleCase(label)}</p> : null}
      {payload.map((item) => (
        <p key={item.dataKey} className="text-slate-600 dark:text-slate-300">
          <span className="font-semibold">{titleCase(item.name || item.dataKey)}:</span> {formatNumber(item.value)}
        </p>
      ))}
    </div>
  );
}

function DashboardTable({ title, subtitle, rows, columns, loading, error }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-950/5 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20"
    >
      <div className="border-b border-slate-200 p-5 dark:border-slate-800">
        <h2 className="text-base font-black text-slate-950 dark:text-white">{title}</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100 text-sm dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-950/70">
            <tr>
              {columns.map(([key, label]) => (
                <th key={key} className="whitespace-nowrap px-5 py-3 text-left text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {loading ? <TableMessage columns={columns.length} message="Loading records..." /> : null}
            {error && !loading ? <TableMessage columns={columns.length} message="Could not load these records." /> : null}
            {!loading && !error && !rows.length ? <TableMessage columns={columns.length} message="No records yet." /> : null}
            {!loading && !error
              ? rows.map((row, index) => (
                  <tr key={row.application_id || row.drive_id || index} className="transition hover:bg-slate-50 dark:hover:bg-slate-800/60">
                    {columns.map(([key, , render]) => (
                      <td key={key} className="max-w-56 whitespace-nowrap px-5 py-4 text-slate-700 dark:text-slate-200">
                        <span className="block truncate">{render ? render(row[key], row) : String(row[key] ?? '-')}</span>
                      </td>
                    ))}
                  </tr>
                ))
              : null}
          </tbody>
        </table>
      </div>
    </motion.section>
  );
}

function TableMessage({ columns, message }) {
  return (
    <tr>
      <td colSpan={columns} className="px-5 py-10 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
        {message}
      </td>
    </tr>
  );
}

function StatusBadge({ value }) {
  const status = String(value || 'unknown');
  const style = statusStyles[status] || 'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700';

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-black ring-1 ${style}`}>
      {titleCase(status)}
    </span>
  );
}
