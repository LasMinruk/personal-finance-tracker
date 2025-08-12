// controllers/adminController.js

const User = require('../models/User');
const Transaction = require('../models/Transaction');

// Manage Users: Admin can view and manage all users
exports.manageUsers = async (req, res) => {
    try {
        const users = await User.find();  // Get all users
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// View Transactions: Admin can view all transactions
exports.viewTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find();  // Get all transactions
        res.status(200).json(transactions);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// Configure Settings: Admin can modify system settings
exports.configureSettings = async (req, res) => {
    try {
        // Example: Configuring category limits
        const { category, limit } = req.body;
        // Your logic for configuring system settings (e.g., saving limits to DB)
        res.status(200).json({ message: `Limit for ${category} set to ${limit}` });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
