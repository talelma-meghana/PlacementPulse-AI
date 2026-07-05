const { body } = require('express-validator');
const { drives } = require('../controllers/resource.controllers');
const { createCrudRoutes } = require('./crud-route.factory');

const optionalFields = [
  body('company_id').optional().isInt({ min: 1 }).toInt(),
  body('drive_title').optional().trim().notEmpty(),
  body('role_offered').optional().trim().notEmpty(),
  body('job_location').optional({ nullable: true }).trim(),
  body('package_lpa').optional().isFloat({ min: 0.01 }).toFloat(),
  body('min_cgpa').optional().isFloat({ min: 0, max: 10 }).toFloat(),
  body('drive_date').optional().isISO8601().toDate(),
  body('application_deadline').optional().isISO8601().toDate(),
  body('status').optional().isIn(['scheduled', 'open', 'closed', 'completed', 'cancelled']),
];

module.exports = createCrudRoutes(drives, {
  create: [
    body('company_id').isInt({ min: 1 }).toInt(),
    body('drive_title').trim().notEmpty(),
    body('role_offered').trim().notEmpty(),
    body('package_lpa').isFloat({ min: 0.01 }).toFloat(),
    body('drive_date').isISO8601().toDate(),
    body('application_deadline').isISO8601().toDate(),
    ...optionalFields,
  ],
  update: optionalFields,
});
