const mongoose = require('mongoose');

const BudgetSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    }, // 🔹 The user who owns this budget

    category: { 
        type: String, 
        required: true, 
        trim: true 
    }, // 🔹 Budget category (e.g., "Food", "Transport")

    amount: { 
        type: Number, 
        required: true, 
        min: 0 
    }, // 🔹 Maximum spending allowed for this category

    startDate: { 
        type: Date, 
        default: Date.now 
    }, // 🔹 When the budget starts (defaults to current date)

    endDate: { 
        type: Date, 
        default: null 
    }, // 🔹 When the budget ends (optional)

    notificationsEnabled: { 
        type: Boolean, 
        default: true 
    } // 🔹 Alerts user if they exceed the budget
}, 
{ 
    timestamps: true // 🔹 Adds `createdAt` and `updatedAt` timestamps
});

module.exports = mongoose.model('Budget', BudgetSchema);
