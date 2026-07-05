const app = require('./app');
const { env } = require('./config/env');
const { testConnection } = require('./config/db');
const logger = require('./utils/logger');

const start = async () => {
  try {
    await testConnection();
    app.listen(env.port, () => {
      logger.info(`API running on http://localhost:${env.port}${env.apiPrefix}`);
    });
  } catch (error) {
    logger.error('Failed to start server', error);
    process.exit(1);
  }
};

start();
