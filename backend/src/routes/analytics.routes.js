const router = require('express').Router();

const AnalyticsController = require('../controllers/analytics.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.get('/dashboard', authenticate, AnalyticsController.dashboard);
router.get('/overview', authenticate, AnalyticsController.overview);
router.get('/department-placement', authenticate, AnalyticsController.departmentPlacement);
router.get('/salary-distribution', authenticate, AnalyticsController.salaryDistribution);
router.get('/monthly-hiring', authenticate, AnalyticsController.monthlyHiring);
router.get('/company-hiring', authenticate, AnalyticsController.companyHiring);
router.get('/offer-acceptance', authenticate, AnalyticsController.offerAcceptance);
router.get('/skill-distribution', authenticate, AnalyticsController.skillDistribution);

module.exports = router;
