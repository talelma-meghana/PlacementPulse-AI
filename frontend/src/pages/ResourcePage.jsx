import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import DataTable from '../components/DataTable.jsx';
import LoadingState from '../components/LoadingState.jsx';
import { api, unwrap } from '../services/api.js';
import { exportCsv, exportExcel } from '../services/exporters.js';

export default function ResourcePage({ config }) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState(config.idKey);
  const [sortOrder, setSortOrder] = useState('DESC');

  const params = useMemo(() => ({ page, limit: 10, search, sortBy, sortOrder, ...filters }), [page, search, sortBy, sortOrder, filters]);
  const query = useQuery({
    queryKey: [config.path, params],
    queryFn: async () => unwrap(await api.get(config.endpoint, { params })),
  });

  const rows = query.data?.data || [];
  const meta = query.data?.meta || { page: 1, pages: 1, total: 0 };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder((value) => (value === 'ASC' ? 'DESC' : 'ASC'));
    } else {
      setSortBy(column);
      setSortOrder('ASC');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-950 dark:text-white">{config.title}</h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400">Search, filter, sort, paginate, and export records.</p>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-slate-200 px-3 py-2 text-sm font-semibold dark:border-slate-700" onClick={() => exportCsv(rows, config.path)} disabled={!rows.length}>CSV</button>
          <button className="rounded-md bg-teal-600 px-3 py-2 text-sm font-semibold text-white" onClick={() => exportExcel(rows, config.path)} disabled={!rows.length}>Excel</button>
        </div>
      </div>

      <section className="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 md:grid-cols-4">
        <input
          className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
          placeholder={`Search ${config.title.toLowerCase()}`}
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
        />
        {config.filters?.map((filter) => (
          <select
            key={filter.name}
            className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
            value={filters[filter.name] || ''}
            onChange={(event) => {
              setFilters({ ...filters, [filter.name]: event.target.value });
              setPage(1);
            }}
          >
            <option value="">{filter.label}: All</option>
            {filter.options.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        ))}
      </section>

      {query.isLoading ? <LoadingState label={`Loading ${config.title}`} /> : null}
      {query.error ? <div className="rounded-lg bg-rose-50 p-5 text-rose-700">Could not load {config.title.toLowerCase()}.</div> : null}
      {!query.isLoading && !query.error ? (
        <>
          <DataTable rows={rows} columns={config.columns} sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} />
          <div className="flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-300 sm:flex-row sm:items-center sm:justify-between">
            <span>Total: {meta.total || 0}</span>
            <div className="flex gap-2">
              <button className="rounded-md border px-3 py-2 dark:border-slate-700" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</button>
              <span className="px-3 py-2">Page {meta.page || page} of {meta.pages || 1}</span>
              <button className="rounded-md border px-3 py-2 dark:border-slate-700" disabled={page >= (meta.pages || 1)} onClick={() => setPage((value) => value + 1)}>Next</button>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
