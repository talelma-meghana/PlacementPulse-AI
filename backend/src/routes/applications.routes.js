const { body } = require('express-validator');
const { applications } = require('../controllers/resource.controllers');
const { createCrudRoutes } = require('./crud-route.factory');

module.exports = createCrudRoutes(applications, {
  createRoles: ['admin', 'officer', 'student'],
  create: [
    body('student_id').isInt({ min: 1 }).toInt(),
    body('drive_id').isInt({ min: 1 }).toInt(),
    body('status').optional().isIn(['submitted', 'shortlisted', 'rejected', 'in_process', 'selected', 'withdrawn']),
  ],
  update: [
    body('student_id').optional().isInt({ min: 1 }).toInt(),
    body('drive_id').optional().isInt({ min: 1 }).toInt(),
    body('status').optional().isIn(['submitted', 'shortlisted', 'rejected', 'in_process', 'selected', 'withdrawn']),
  ],
});
