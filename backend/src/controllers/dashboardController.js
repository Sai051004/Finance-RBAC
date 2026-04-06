const dashboardService = require('../services/dashboardService');
const asyncHandler = require('../middlewares/asyncHandler');

exports.getSummary = asyncHandler(async (req, res, next) => {
    const summary = await dashboardService.getSummary(req.user.id);
    res.status(200).json({ status: 'success', data: summary });
});

exports.getCategoryTotals = asyncHandler(async (req, res, next) => {
    const categoryTotals = await dashboardService.getCategoryTotals(req.user.id);
    res.status(200).json({ status: 'success', data: categoryTotals });
});

exports.getTrends = asyncHandler(async (req, res, next) => {
    const trends = await dashboardService.getTrends(req.user.id);
    res.status(200).json({ status: 'success', data: trends });
});
