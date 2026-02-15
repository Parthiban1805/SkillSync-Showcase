// SECTION: Authentication Middleware (middleware/authMiddleware.js)
const jwt = require('jsonwebtoken');
const { logger } = require('../utils/logger');

const protect = (req, res, next) => {
    const token = req.cookies.token; // Ensure cookie-parser is used

    if (!token) {
        logger.warn('Authorization failed: No token provided.', { ip: req.ip });
        return res.status(401).json({ message: 'Not authorized, no token' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.userDetails; // Attach user details to the request
        next();
    } catch (error) {
        logger.error('Authorization failed: Invalid token.', { ip: req.ip, error: error.message });
        return res.status(401).json({ message: 'Not authorized, token failed' });
    }
};

const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            logger.warn(`Forbidden access attempt by user ${req.user?.email || 'unknown'}`, { ip: req.ip });
            return res.status(403).json({ message: `Forbidden: Access requires ${roles.join(', ')}` });
        }
        next();
    };
};

module.exports = { protect, authorize };
