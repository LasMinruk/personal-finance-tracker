const Transaction = require('../models/Transaction');
const Goal = require('../models/Goal');

// 📌 Create a New Transaction
exports.createTransaction = async (req, res) => {
    try {
        const { type, category, amount,currency, date, tags, note, recurring, recurrencePattern } = req.body;

        if (!type || !category || !amount || !currency) {
            
            return res.status(400).json({ message: "Please provide type, category, amount, and currency." });
        }
        

        const transaction = new Transaction({
            userId: req.user.id,
            type,
            category,
            amount,
            currency,
            date,
            tags,
            note,
            recurring,
            recurrencePattern
        });

        await transaction.save();
        res.status(201).json(transaction);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// 📌 Get All Transactions for a User
exports.getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({ userId: req.user.id }).sort({ date: -1 });
        res.status(200).json(transactions);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// 📌 Get a Single Transaction by ID
exports.getTransactionById = async (req, res) => {
    try {
        const transaction = await Transaction.findOne({ _id: req.params.id, userId: req.user.id });

        if (!transaction) return res.status(404).json({ message: "Transaction not found" });

        res.status(200).json(transaction);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// 📌 Update a Transaction
exports.updateTransaction = async (req, res) => {
    try {
        const { type, category, amount, date, tags, note, recurring, recurrencePattern } = req.body;

        let transaction = await Transaction.findOne({ _id: req.params.id, userId: req.user.id });

        if (!transaction) return res.status(404).json({ message: "Transaction not found" });

        transaction.type = type || transaction.type;
        transaction.category = category || transaction.category;
        transaction.amount = amount || transaction.amount;
        transaction.date = date || transaction.date;
        transaction.tags = tags || transaction.tags;
        transaction.note = note || transaction.note;
        transaction.recurring = recurring || transaction.recurring;
        transaction.recurrencePattern = recurrencePattern || transaction.recurrencePattern;

        await transaction.save();
        res.status(200).json(transaction);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// 📌 Delete a Transaction
exports.deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, userId: req.user.id });

        if (!transaction) return res.status(404).json({ message: "Transaction not found" });

        res.status(200).json({ message: "Transaction deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};


const { getExchangeRate } = require('../services/currencyService');

// 📌 Create a New Transaction with Currency Conversion
exports.createTransaction = async (req, res) => {
    try {
        console.log("Incoming Request Body:", req.body); // ✅ Add this for debugging

        const { type, category, amount, currency, date, tags, note, recurring, recurrencePattern } = req.body;

        if (!type || !category || !amount || !currency) {
            return res.status(400).json({ message: "Please provide all required fields" });
        }

        const transaction = new Transaction({
            userId: req.user.id,
            type,
            category,
            amount,
            currency,
            date,
            tags,
            note,
            recurring,
            recurrencePattern
        });

        await transaction.save();
        res.status(201).json(transaction);
    } catch (error) {
        console.error("Transaction Creation Error:", error);
        res.status(500).json({ message: "Server Error" });
    }
};


// 📌 Get All Transactions with Conversion Option
exports.getTransactions = async (req, res) => {
    try {
        const { targetCurrency } = req.query;
        let transactions = await Transaction.find({ userId: req.user.id }).sort({ date: -1 });

        if (targetCurrency) {
            const exchangeRate = await getExchangeRate('USD', targetCurrency);
            transactions = transactions.map(txn => ({
                ...txn._doc,
                convertedAmount: txn.amount * exchangeRate,
                convertedCurrency: targetCurrency
            }));
        }

        res.status(200).json(transactions);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};
