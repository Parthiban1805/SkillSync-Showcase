const { logger } = require('../utils/logger');

const errorMiddleware = (err, req, res, next) => {
    logger.error('❌ An error occurred:', err.stack || err);

    const statusCode = err.statusCode || 500;
    const errorResponse = {
        message: err.message || 'An internal server error occurred.',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    };

    res.status(statusCode).json(errorResponse);
};

module.exports = errorMiddleware;
