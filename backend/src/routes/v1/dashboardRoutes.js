const express = require('express');
const { 
    getSummary,
    getCategoryTotals,
    getTrends 
} = require('../../controllers/dashboardController');
const { protect } = require('../../middlewares/auth');

const router = express.Router();

router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: High level metrics and analytics
 */

/**
 * @swagger
 * /dashboard/summary:
 *   get:
 *     summary: Get user net balance, income, expenses
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Returned summary metrics
 */
router.get('/summary', getSummary);

/**
 * @swagger
 * /dashboard/category-totals:
 *   get:
 *     summary: Get total sum of expenditures or income grouped by categories
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Returned category sum groupings
 */
router.get('/category-totals', getCategoryTotals);

/**
 * @swagger
 * /dashboard/trends:
 *   get:
 *     summary: Get aggregates broken down chronologically
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Trends successfully returned
 */
router.get('/trends', getTrends);

module.exports = router;
