import { titleCase } from '../utils/format.js';

export default function DataTable({ rows, columns, sortBy, sortOrder, onSort }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-950">
            <tr>
              {columns.map((column) => (
                <th key={column} className="whitespace-nowrap px-4 py-3 text-left font-semibold text-slate-600 dark:text-slate-300">
                  <button className="flex items-center gap-2" onClick={() => onSort(column)}>
                    {titleCase(column)}
                    {sortBy === column ? <span>{sortOrder === 'ASC' ? '↑' : '↓'}</span> : null}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {rows.length ? rows.map((row, index) => (
              <tr key={row.id || row[columns[0]] || index} className="hover:bg-slate-50 dark:hover:bg-slate-800/70">
                {columns.map((column) => (
                  <td key={column} className="max-w-64 truncate px-4 py-3 text-slate-700 dark:text-slate-200">
                    {String(row[column] ?? '-')}
                  </td>
                ))}
              </tr>
            )) : (
              <tr>
                <td colSpan={columns.length} className="px-4 py-10 text-center text-slate-500">No records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
