export const formatNumber = (value) => new Intl.NumberFormat('en-IN').format(Number(value || 0));

export const formatLpa = (value) => (value || value === 0 ? `${Number(value).toFixed(2)} LPA` : '0.00 LPA');

export const titleCase = (value) => String(value || '')
  .replaceAll('_', ' ')
  .replace(/\b\w/g, (letter) => letter.toUpperCase());
