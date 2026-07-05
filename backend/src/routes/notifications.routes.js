const { body } = require('express-validator');
const { notifications } = require('../controllers/resource.controllers');
const { createCrudRoutes } = require('./crud-route.factory');

module.exports = createCrudRoutes(notifications, {
  create: [
    body('user_id').isInt({ min: 1 }).toInt(),
    body('title').trim().notEmpty(),
    body('message').trim().notEmpty(),
    body('notification_type').optional().isIn(['application', 'drive', 'offer', 'interview', 'system']),
    body('is_read').optional().isBoolean().toBoolean(),
  ],
  updateRoles: ['admin', 'officer', 'student', 'recruiter'],
  update: [
    body('title').optional().trim().notEmpty(),
    body('message').optional().trim().notEmpty(),
    body('notification_type').optional().isIn(['application', 'drive', 'offer', 'interview', 'system']),
    body('is_read').optional().isBoolean().toBoolean(),
  ],
});
