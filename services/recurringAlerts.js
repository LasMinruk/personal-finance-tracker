const Transaction = require('../models/Transaction');
const { sendNotification } = require('./notificationService');
const User = require('../models/User');

// 📌 Check Upcoming Recurring Transactions
const checkRecurringTransactions = async () => {
    try {
        const today = new Date().toISOString().split('T')[0]; // Format: YYYY-MM-DD

        const transactions = await Transaction.find({ recurring: true });

        for (let txn of transactions) {
            const user = await User.findById(txn.userId);

            if (!user) continue;

            let shouldNotify = false;

            if (txn.recurrencePattern === "daily") {
                shouldNotify = true;
            } else if (txn.recurrencePattern === "weekly" && new Date(txn.date).getDay() === new Date().getDay()) {
                shouldNotify = true;
            } else if (txn.recurrencePattern === "monthly" && new Date(txn.date).getDate() === new Date().getDate()) {
                shouldNotify = true;
            }

            if (shouldNotify) {
                const subject = `🔔 Upcoming Payment Reminder: ${txn.category}`;
                const message = `Reminder: Your recurring ${txn.type} of $${txn.amount} for ${txn.category} is due today.`;

                // Send email notification
                await sendNotification(user.email, subject, message);
            }
        }
    } catch (error) {
        console.error("❌ Error checking recurring transactions:", error);
    }
};

module.exports = { checkRecurringTransactions };
