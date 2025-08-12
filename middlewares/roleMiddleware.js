// middleware/roleMiddleware.js

const User = require('../models/User');

const isAdmin = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);  // Assuming user ID is in req.user after authentication
        if (user.role !== 'admin') {
            return res.status(403).json({ message: 'Access denied. Admins only.' });
        }
        next();  // Proceed to the next middleware/route handler
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { isAdmin };
