const { body } = require('express-validator');
const { offers } = require('../controllers/resource.controllers');
const { createCrudRoutes } = require('./crud-route.factory');

module.exports = createCrudRoutes(offers, {
  createRoles: ['admin', 'officer', 'recruiter'],
  updateRoles: ['admin', 'officer', 'recruiter', 'student'],
  create: [
    body('application_id').isInt({ min: 1 }).toInt(),
    body('offered_lpa').isFloat({ min: 0.01 }).toFloat(),
    body('offer_date').isISO8601().toDate(),
    body('joining_date').optional({ nullable: true }).isISO8601().toDate(),
    body('offer_status').optional().isIn(['pending', 'accepted', 'declined', 'expired']),
  ],
  update: [
    body('application_id').optional().isInt({ min: 1 }).toInt(),
    body('offered_lpa').optional().isFloat({ min: 0.01 }).toFloat(),
    body('offer_date').optional().isISO8601().toDate(),
    body('joining_date').optional({ nullable: true }).isISO8601().toDate(),
    body('offer_status').optional().isIn(['pending', 'accepted', 'declined', 'expired']),
  ],
});
