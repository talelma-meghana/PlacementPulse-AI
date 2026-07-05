const { body } = require('express-validator');
const { companies } = require('../controllers/resource.controllers');
const { createCrudRoutes } = require('./crud-route.factory');

module.exports = createCrudRoutes(companies, {
  create: [
    body('company_name').trim().notEmpty(),
    body('industry').trim().notEmpty(),
    body('website').optional({ nullable: true }).isURL(),
    body('headquarters').optional({ nullable: true }).trim(),
  ],
  update: [
    body('company_name').optional().trim().notEmpty(),
    body('industry').optional().trim().notEmpty(),
    body('website').optional({ nullable: true }).isURL(),
    body('headquarters').optional({ nullable: true }).trim(),
  ],
});
