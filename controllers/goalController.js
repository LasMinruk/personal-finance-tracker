const Goal = require('../models/Goal');

// 📌 Create a New Goal
exports.createGoal = async (req, res) => {
    try {
        const { title, targetAmount, deadline } = req.body;

        if (!title || !targetAmount || !deadline) {
            return res.status(400).json({ message: "All fields are required." });
        }

        const goal = new Goal({
            userId: req.user.id,
            title,
            targetAmount,
            deadline
        });

        await goal.save();
        res.status(201).json(goal);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// 📌 Get All Goals for a User
exports.getGoals = async (req, res) => {
    try {
        const goals = await Goal.find({ userId: req.user.id }).sort({ deadline: 1 });
        res.status(200).json(goals);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// 📌 Update a Goal (Progress or Completion)
exports.updateGoal = async (req, res) => {
    try {
        const { currentAmount, status } = req.body;

        let goal = await Goal.findOne({ _id: req.params.id, userId: req.user.id });

        if (!goal) return res.status(404).json({ message: "Goal not found" });

        goal.currentAmount = currentAmount !== undefined ? currentAmount : goal.currentAmount;
        goal.status = status || goal.status;

        await goal.save();
        res.status(200).json(goal);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// 📌 Delete a Goal
exports.deleteGoal = async (req, res) => {
    try {
        const goal = await Goal.findOneAndDelete({ _id: req.params.id, userId: req.user.id });

        if (!goal) return res.status(404).json({ message: "Goal not found" });

        res.status(200).json({ message: "Goal deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};
