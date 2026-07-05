import { useQuery } from '@tanstack/react-query';
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import ChartPanel from '../components/ChartPanel.jsx';
import LoadingState from '../components/LoadingState.jsx';
import { api, unwrap } from '../services/api.js';

export default function Analytics() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['analytics-dashboard'],
    queryFn: async () => unwrap(await api.get('/analytics/dashboard')),
  });

  if (isLoading) return <LoadingState label="Loading analytics" />;
  if (error) return <div className="rounded-lg bg-rose-50 p-5 text-rose-700">Analytics could not be loaded.</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-950 dark:text-white">Analytics</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">Charts for department placement, salary, hiring, skills, and offers.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <BarPanel title="Department Placement" data={data.departmentPlacement} x="department_name" y="placement_percentage" />
        <BarPanel title="Company Hiring" data={data.companyHiring} x="company_name" y="accepted_offers" />
        <BarPanel title="Salary Distribution" data={data.salaryDistribution} x="bucket" y="total" />
        <LinePanel title="Monthly Placement" data={data.monthlyHiring} x="month" y="offers" />
        <BarPanel title="Skill Distribution" data={data.skillDistribution} x="skill_name" y="total_students" />
        <PiePanel title="Offer Acceptance" data={data.offerAcceptance} nameKey="offer_status" dataKey="total" />
      </div>
    </div>
  );
}

function BarPanel({ title, data, x, y }) {
  return (
    <ChartPanel title={title}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={x} />
          <YAxis />
          <Tooltip />
          <Bar dataKey={y} fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
    </ChartPanel>
  );
}

function LinePanel({ title, data, x, y }) {
  return (
    <ChartPanel title={title}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={x} />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey={y} stroke="#0f766e" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </ChartPanel>
  );
}

function PiePanel({ title, data, nameKey, dataKey }) {
  const colors = ['#0f766e', '#2563eb', '#d97706', '#e11d48', '#7c3aed'];
  return (
    <ChartPanel title={title}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey={dataKey} nameKey={nameKey} outerRadius={95} label>
            {data?.map((entry, index) => <Cell key={entry[nameKey]} fill={colors[index % colors.length]} />)}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </ChartPanel>
  );
}
