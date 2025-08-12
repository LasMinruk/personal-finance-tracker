const mongoose = require('mongoose');

const GoalSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    title: { 
        type: String, 
        required: true, 
        trim: true 
    }, // Goal title (e.g., "Buy a Car")
    targetAmount: { 
        type: Number, 
        required: true, 
        min: 1 
    }, // Target savings amount
    currentAmount: { 
        type: Number, 
        default: 0 
    }, // Progress toward the goal
    deadline: { 
        type: Date, 
        required: true 
    }, // Date by which user wants to achieve this goal
    status: { 
        type: String, 
        enum: ['in-progress', 'completed'], 
        default: 'in-progress' 
    }
}, { timestamps: true });

module.exports = mongoose.model('Goal', GoalSchema);
