const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    type: {
        type: String,
        enum: ['summary', 'category', 'trend', 'filter'],
        required: true
    },
    generatedAt: {
        type: Date,
        default: Date.now
    },
    data: {
        type: Object, // Stores the actual report data
        required: true
    }
});

module.exports = mongoose.model('Report', ReportSchema);
