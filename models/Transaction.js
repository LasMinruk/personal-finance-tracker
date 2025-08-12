const mongoose = require("mongoose");

const TransactionSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User", 
        required: true 
    }, // 🔹 References the User who owns this transaction

    type: { 
        type: String, 
        enum: ["income", "expense"], 
        required: true 
    }, // 🔹 Defines if it's an "income" or "expense" transaction

    category: { 
        type: String, 
        required: true, 
        trim: true 
    }, // 🔹 Category of transaction (e.g., "Food", "Salary")

    amount: { 
        type: Number, 
        required: true, 
        min: 0 
    }, // 🔹 Transaction amount (must be non-negative)

    currency: { 
        type: String, 
        required: true, 
        default: "USD" 
    }, // 🔹 Currency (default is "USD")

    exchangeRate: { 
        type: Number, 
        default: 1 
    }, // 🔹 Stores exchange rate at the time of transaction

    date: { 
        type: Date, 
        default: Date.now 
    }, // 🔹 Transaction date (defaults to current date)

    tags: { 
        type: [String], 
        default: [] 
    }, // 🔹 Optional tags for filtering (e.g., ["#groceries", "#travel"])

    note: { 
        type: String, 
        trim: true, 
        default: "" 
    }, // 🔹 Additional notes about the transaction

    recurring: { 
        type: Boolean, 
        default: false 
    }, // 🔹 Specifies if the transaction is recurring

    recurrencePattern: { 
        type: String, 
        enum: ["daily", "weekly", "monthly"], 
        default: null 
    } // 🔹 Recurrence frequency (null if not recurring)
}, 
{ 
    timestamps: true // 🔹 Automatically adds `createdAt` and `updatedAt` timestamps
});

module.exports = mongoose.model("Transaction", TransactionSchema);
