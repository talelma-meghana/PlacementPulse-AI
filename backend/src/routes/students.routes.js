const { body } = require('express-validator');
const { students } = require('../controllers/resource.controllers');
const { createCrudRoutes } = require('./crud-route.factory');

const fields = [
  body('user_id').optional().isInt({ min: 1 }).toInt(),
  body('department_id').optional().isInt({ min: 1 }).toInt(),
  body('enrollment_no').optional().trim().notEmpty(),
  body('graduation_year').optional().isInt({ min: 2000, max: 2100 }).toInt(),
  body('cgpa').optional().isFloat({ min: 0, max: 10 }).toFloat(),
  body('phone').optional({ nullable: true }).trim(),
  body('resume_url').optional({ nullable: true }).isURL(),
  body('placement_status').optional().isIn(['not_applied', 'active', 'placed']),
];

module.exports = createCrudRoutes(students, {
  create: [
    body('user_id').isInt({ min: 1 }).toInt(),
    body('department_id').isInt({ min: 1 }).toInt(),
    body('enrollment_no').trim().notEmpty(),
    body('graduation_year').isInt({ min: 2000, max: 2100 }).toInt(),
    body('cgpa').isFloat({ min: 0, max: 10 }).toFloat(),
    ...fields,
  ],
  update: fields,
});
