const { checkBudgetLimits } = require('../services/budgetAlerts');
const { checkRecurringTransactions } = require('../services/recurringAlerts');

exports.triggerBudgetCheck = async (req, res) => {
    await checkBudgetLimits();
    res.status(200).json({ message: "Budget check triggered." });
};

exports.triggerRecurringCheck = async (req, res) => {
    await checkRecurringTransactions();
    res.status(200).json({ message: "Recurring transaction check triggered." });
};
