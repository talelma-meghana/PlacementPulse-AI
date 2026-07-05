const AnalyticsService = require('../services/analytics.service');
const asyncHandler = require('../utils/async-handler');

exports.dashboard = asyncHandler(async (_req, res) => {
  res.json({ success: true, data: await AnalyticsService.getDashboard() });
});

exports.overview = asyncHandler(async (_req, res) => {
  res.json({ success: true, data: await AnalyticsService.getOverview() });
});

exports.departmentPlacement = asyncHandler(async (_req, res) => {
  res.json({ success: true, data: await AnalyticsService.getDepartmentPlacement() });
});

exports.salaryDistribution = asyncHandler(async (_req, res) => {
  res.json({ success: true, data: await AnalyticsService.getSalaryDistribution() });
});

exports.monthlyHiring = asyncHandler(async (_req, res) => {
  res.json({ success: true, data: await AnalyticsService.getMonthlyHiring() });
});

exports.companyHiring = asyncHandler(async (_req, res) => {
  res.json({ success: true, data: await AnalyticsService.getCompanyHiring() });
});

exports.offerAcceptance = asyncHandler(async (_req, res) => {
  res.json({ success: true, data: await AnalyticsService.getOfferAcceptance() });
});

exports.skillDistribution = asyncHandler(async (_req, res) => {
  res.json({ success: true, data: await AnalyticsService.getSkillDistribution() });
});
