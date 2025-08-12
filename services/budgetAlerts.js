const Budget = require('../models/Budget');
const Transaction = require('../models/Transaction');
const { sendNotification } = require('./notificationService');
const User = require('../models/User');

// 📌 Check Budget Limit & Notify User
const checkBudgetLimits = async () => {
    try {
        const budgets = await Budget.find({ notificationsEnabled: true });

        for (let budget of budgets) {
            const totalSpent = await Transaction.aggregate([
                { $match: { userId: budget.userId, category: budget.category, type: "expense" } },
                { $group: { _id: null, totalAmount: { $sum: "$amount" } } }
            ]);

            if (totalSpent.length > 0 && totalSpent[0].totalAmount >= budget.amount) {
                const user = await User.findById(budget.userId);
                const subject = `🚨 Budget Alert: ${budget.category}`;
                const message = `You have exceeded your budget of $${budget.amount} for ${budget.category}.`;

                // Send notification email
                await sendNotification(user.email, subject, message);
            }
        }
    } catch (error) {
        console.error("❌ Error checking budget limits:", error);
    }
};

module.exports = { checkBudgetLimits };
