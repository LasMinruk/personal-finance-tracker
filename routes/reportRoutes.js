const express = require('express');
const { authMiddleware } = require('../middlewares/authMiddleware');
const {
    getIncomeExpenseSummary,
    getTransactionsByCategory,
    getMonthlySpendingTrends,
    getFilteredTransactions
} = require('../controllers/reportController');

const router = express.Router();

router.get('/summary', authMiddleware, getIncomeExpenseSummary);
router.get('/categories', authMiddleware, getTransactionsByCategory);
router.get('/trends', authMiddleware, getMonthlySpendingTrends);
router.get('/filter', authMiddleware, getFilteredTransactions);

module.exports = router;
