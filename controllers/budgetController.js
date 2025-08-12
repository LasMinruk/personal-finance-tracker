const Budget = require('../models/Budget');

// 📌 Create a New Budget
exports.createBudget = async (req, res) => {
    try {
        const { category, amount, startDate, endDate, notificationsEnabled } = req.body;

        if (!category || !amount) {
            return res.status(400).json({ message: "Category and amount are required" });
        }

        const budget = new Budget({
            userId: req.user.id,
            category,
            amount,
            startDate,
            endDate,
            notificationsEnabled
        });

        await budget.save();
        res.status(201).json(budget);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// 📌 Get All Budgets for a User
exports.getBudgets = async (req, res) => {
    try {
        const budgets = await Budget.find({ userId: req.user.id }).sort({ startDate: -1 });
        res.status(200).json(budgets);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// 📌 Get a Single Budget by ID
exports.getBudgetById = async (req, res) => {
    try {
        const budget = await Budget.findOne({ _id: req.params.id, userId: req.user.id });

        if (!budget) return res.status(404).json({ message: "Budget not found" });

        res.status(200).json(budget);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// 📌 Update a Budget
exports.updateBudget = async (req, res) => {
    try {
        const { category, amount, startDate, endDate, notificationsEnabled } = req.body;

        let budget = await Budget.findOne({ _id: req.params.id, userId: req.user.id });

        if (!budget) return res.status(404).json({ message: "Budget not found" });

        budget.category = category || budget.category;
        budget.amount = amount || budget.amount;
        budget.startDate = startDate || budget.startDate;
        budget.endDate = endDate || budget.endDate;
        budget.notificationsEnabled = notificationsEnabled !== undefined ? notificationsEnabled : budget.notificationsEnabled;

        await budget.save();
        res.status(200).json(budget);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// 📌 Delete a Budget
exports.deleteBudget = async (req, res) => {
    try {
        const budget = await Budget.findOneAndDelete({ _id: req.params.id, userId: req.user.id });

        if (!budget) return res.status(404).json({ message: "Budget not found" });

        res.status(200).json({ message: "Budget deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};
