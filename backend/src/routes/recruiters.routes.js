const { body } = require('express-validator');
const { recruiters } = require('../controllers/resource.controllers');
const { createCrudRoutes } = require('./crud-route.factory');

module.exports = createCrudRoutes(recruiters, {
  create: [
    body('user_id').isInt({ min: 1 }).toInt(),
    body('company_id').isInt({ min: 1 }).toInt(),
    body('designation').optional({ nullable: true }).trim(),
    body('phone').optional({ nullable: true }).trim(),
  ],
  update: [
    body('user_id').optional().isInt({ min: 1 }).toInt(),
    body('company_id').optional().isInt({ min: 1 }).toInt(),
    body('designation').optional({ nullable: true }).trim(),
    body('phone').optional({ nullable: true }).trim(),
  ],
});
