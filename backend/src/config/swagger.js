const swaggerJsdoc = require('swagger-jsdoc');
const { env } = require('./env');

module.exports = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'PlacementPulse AI API',
      version: '1.0.0',
      description: 'REST API for placement management and analytics.',
    },
    servers: [{ url: `http://localhost:${env.port}${env.apiPrefix}` }],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
    },
  },
  apis: ['./src/routes/*.js'],
});
