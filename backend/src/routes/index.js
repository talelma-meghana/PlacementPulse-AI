const router = require('express').Router();

router.use('/auth', require('./auth.routes'));
router.use('/departments', require('./departments.routes'));
router.use('/students', require('./students.routes'));
router.use('/companies', require('./companies.routes'));
router.use('/recruiters', require('./recruiters.routes'));
router.use('/drives', require('./drives.routes'));
router.use('/applications', require('./applications.routes'));
router.use('/interviews', require('./interviews.routes'));
router.use('/offers', require('./offers.routes'));
router.use('/notifications', require('./notifications.routes'));
router.use('/analytics', require('./analytics.routes'));

module.exports = router;
