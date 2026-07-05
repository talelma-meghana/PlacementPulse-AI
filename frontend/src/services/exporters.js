const download = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
};

export const exportCsv = (rows, filename) => {
  const headers = Object.keys(rows[0] || {});
  const escape = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`;
  const csv = [headers.join(','), ...rows.map((row) => headers.map((key) => escape(row[key])).join(','))].join('\n');
  download(new Blob([csv], { type: 'text/csv;charset=utf-8;' }), `${filename}.csv`);
};

export const exportExcel = (rows, filename) => {
  const headers = Object.keys(rows[0] || {});
  const escape = (value) => String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  const table = `
    <table>
      <thead><tr>${headers.map((header) => `<th>${escape(header)}</th>`).join('')}</tr></thead>
      <tbody>
        ${rows.map((row) => `<tr>${headers.map((key) => `<td>${escape(row[key])}</td>`).join('')}</tr>`).join('')}
      </tbody>
    </table>
  `;
  download(new Blob([table], { type: 'application/vnd.ms-excel;charset=utf-8;' }), `${filename}.xls`);
};
