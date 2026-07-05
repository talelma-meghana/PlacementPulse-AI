const { body } = require('express-validator');
const { departments } = require('../controllers/resource.controllers');
const { createCrudRoutes } = require('./crud-route.factory');

module.exports = createCrudRoutes(departments, {
  create: [
    body('department_code').trim().notEmpty(),
    body('department_name').trim().notEmpty(),
    body('hod_name').optional({ nullable: true }).trim(),
  ],
  update: [
    body('department_code').optional().trim().notEmpty(),
    body('department_name').optional().trim().notEmpty(),
    body('hod_name').optional({ nullable: true }).trim(),
  ],
});
