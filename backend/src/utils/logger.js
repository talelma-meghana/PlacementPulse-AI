const format = (level, message, meta) => {
  const payload = meta ? ` ${JSON.stringify(meta)}` : '';
  return `[${new Date().toISOString()}] ${level.toUpperCase()} ${message}${payload}`;
};

module.exports = {
  info: (message, meta) => console.log(format('info', message, meta)),
  warn: (message, meta) => console.warn(format('warn', message, meta)),
  error: (message, meta) => console.error(format('error', message, meta)),
};
