const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');



dotenv.config();

if (process.env.NODE_ENV !== 'test') {
    connectDB();
}

const app = express();
app.use(express.json());

// ✅ Load Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/transactions', require('./routes/transactionRoutes'));
app.use('/api/budgets', require('./routes/budgetRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));
app.use('/api/goals', require('./routes/goalRoutes'));
app.use('/api/admin', require('./routes/adminRoutes')); // ✅ Add Admin Routes

if (process.env.NODE_ENV !== 'test') {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
}

module.exports = app;
