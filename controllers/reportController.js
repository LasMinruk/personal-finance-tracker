const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');

// 📌 Generate Income vs. Expense Summary
exports.getIncomeExpenseSummary = async (req, res) => {
    try {
        const transactions = await Transaction.find({ userId: req.user.id });

        let incomeTotal = 0, expenseTotal = 0;

        transactions.forEach(txn => {
            if (txn.type === 'income') {
                incomeTotal += txn.amount;
            } else if (txn.type === 'expense') {
                expenseTotal += txn.amount;
            }
        });

        res.status(200).json({
            incomeTotal,
            expenseTotal,
            balance: incomeTotal - expenseTotal
        });
    } catch (error) {
        console.error("❌ Error in getIncomeExpenseSummary:", error);
        res.status(500).json({ message: "Server Error" });
    }
};

// 📌 Get Transactions Grouped by Category
exports.getTransactionsByCategory = async (req, res) => {
    try {
        console.log("🔍 User ID:", req.user.id);  // ✅ Debugging log

        const transactions = await Transaction.aggregate([
            { $match: { userId: new mongoose.Types.ObjectId(req.user.id) } }, // ✅ Convert userId to ObjectId
            { $group: { _id: "$category", totalAmount: { $sum: "$amount" } } },
            { $sort: { totalAmount: -1 } }
        ]);

        console.log("📊 Grouped Transactions:", transactions); // ✅ Debugging log
        res.status(200).json(transactions);
    } catch (error) {
        console.error("❌ Error in getTransactionsByCategory:", error);
        res.status(500).json({ message: "Server Error" });
    }
};

// 📌 Get Monthly Spending Trends
exports.getMonthlySpendingTrends = async (req, res) => {
    try {
        console.log("🔍 User ID:", req.user.id);  // ✅ Debugging log

        // Step 1: Check if transactions exist for this user
        const transactions = await Transaction.find({ 
            userId: new mongoose.Types.ObjectId(req.user.id), 
            type: "expense" 
        });
        console.log("💰 User Expense Transactions:", transactions);  // ✅ Debugging log

        if (transactions.length === 0) {
            return res.status(404).json({ message: "No expenses found for this user" });
        }

        // Step 2: Aggregate transactions by month/year
        const trends = await Transaction.aggregate([
            { $match: { 
                userId: new mongoose.Types.ObjectId(req.user.id), 
                type: "expense" 
            }},
            { $group: {
                _id: { month: { $month: "$date" }, year: { $year: "$date" } },
                totalSpent: { $sum: "$amount" }
            }},
            { $sort: { "_id.year": 1, "_id.month": 1 } }
        ]);

        console.log("📊 Spending Trends:", trends); // ✅ Debugging log
        res.status(200).json(trends);
    } catch (error) {
        console.error("❌ Error in getMonthlySpendingTrends:", error);
        res.status(500).json({ message: "Server Error" });
    }
};

// 📌 Get Filtered Transactions (By Date, Category, Tags)
exports.getFilteredTransactions = async (req, res) => {
    try {
        const { startDate, endDate, category, tags } = req.query;
        let filter = { userId: new mongoose.Types.ObjectId(req.user.id) };

        if (startDate && endDate) {
            filter.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
        }
        if (category) {
            filter.category = category;
        }
        if (tags) {
            filter.tags = { $in: tags.split(',') }; // Multiple tags as comma-separated values
        }

        const transactions = await Transaction.find(filter).sort({ date: -1 });

        if (transactions.length === 0) {
            return res.status(404).json({ message: "No transactions found for the given criteria" });
        }

        res.status(200).json(transactions);
    } catch (error) {
        console.error("❌ Error in getFilteredTransactions:", error);
        res.status(500).json({ message: "Server Error" });
    }
};
