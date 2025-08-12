const express = require('express');
const { triggerBudgetCheck, triggerRecurringCheck } = require('../controllers/notificationController');
const { authMiddleware } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/budget-check', authMiddleware, triggerBudgetCheck);
router.get('/recurring-check', authMiddleware, triggerRecurringCheck);

module.exports = router;
