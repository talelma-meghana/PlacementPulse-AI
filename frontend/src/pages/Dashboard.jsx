import { useQuery } from '@tanstack/react-query';
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import ChartPanel from '../components/ChartPanel.jsx';
import LoadingState from '../components/LoadingState.jsx';
import MetricCard from '../components/MetricCard.jsx';
import { api, unwrap } from '../services/api.js';
import { formatLpa, formatNumber } from '../utils/format.js';

export default function Dashboard() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => unwrap(await api.get('/analytics/dashboard')),
  });

  if (isLoading) return <LoadingState label="Loading dashboard" />;
  if (error) return <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-amber-900">Dashboard data is unavailable. Start backend and MySQL, then refresh.</div>;

  const overview = data.overview || {};
  const colors = ['#0f766e', '#2563eb', '#d97706', '#e11d48', '#7c3aed'];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-950 dark:text-white">Dashboard</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">Placement operations and hiring outcomes at a glance.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Placement %" value={`${overview.placement_percentage || 0}%`} accent="teal" />
        <MetricCard label="Average Package" value={formatLpa(overview.average_package)} accent="blue" />
        <MetricCard label="Highest Package" value={formatLpa(overview.highest_package)} accent="amber" />
        <MetricCard label="Placed Students" value={formatNumber(overview.placed_students)} accent="rose" />
        <MetricCard label="Companies" value={formatNumber(overview.total_companies)} accent="teal" />
        <MetricCard label="Drives" value={formatNumber(data.monthlyHiring?.reduce((sum, row) => sum + Number(row.offers || 0), 0))} accent="blue" />
        <MetricCard label="Offers" value={formatNumber(overview.accepted_offers)} accent="amber" />
        <MetricCard label="Students" value={formatNumber(overview.total_students)} accent="rose" />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <ChartPanel title="Department Placement">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.departmentPlacement}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="department_name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="placed_students" fill="#0f766e" />
            </BarChart>
          </ResponsiveContainer>
        </ChartPanel>
        <ChartPanel title="Offer Acceptance">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data.offerAcceptance} dataKey="total" nameKey="offer_status" outerRadius={95} label>
                {data.offerAcceptance?.map((entry, index) => <Cell key={entry.offer_status} fill={colors[index % colors.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartPanel>
      </div>
    </div>
  );
}
