const express = require('express');
const { manageUsers, viewTransactions, configureSettings } = require('../controllers/adminController');
const { authMiddleware } = require('../middlewares/authMiddleware'); 
const { isAdmin } = require('../middlewares/roleMiddleware'); 

const router = express.Router();

// ✅ TEST ROUTE - This should return "Admin route is working!"
router.get('/', (req, res) => {
    res.json({ message: "Admin route is working!" });
});

// Route to manage users (only accessible by admin)
router.get('/manage-users', authMiddleware, isAdmin, manageUsers);

// Route to view all transactions (only accessible by admin)
router.get('/transactions', authMiddleware, isAdmin, viewTransactions);

// Route to configure system settings (e.g., set categories, limits)
router.post('/settings', authMiddleware, isAdmin, configureSettings);

module.exports = router;
