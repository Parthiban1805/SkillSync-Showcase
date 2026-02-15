// SECTION: Logger Utility (utils/logger.js)
const winston = require('winston');

const logFormat = winston.format.printf(({ level, message, timestamp, stack }) => {
    return `${timestamp} ${level}: ${stack || message}`;
});

const logger = winston.createLogger({
    level: process.env.LOG_LEVEL || 'info',
    format: winston.format.combine(
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        winston.format.errors({ stack: true }),
        winston.format.splat(),
        logFormat
    ),
    transports: [
        new winston.transports.Console({
            format: winston.format.combine(winston.format.colorize(), logFormat),
        }),
    ],
});

if (process.env.NODE_ENV === 'production') {
    logger.add(new winston.transports.File({ filename: process.env.LOG_FILE || 'app.log' }));
}

const httpLogger = (req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        const { method, originalUrl } = req;
        const { statusCode } = res;
        const user = req.user ? req.user.email : 'Guest';
        logger.http(`${method} ${originalUrl} ${statusCode} ${duration}ms - User: ${user}`);
    });
    next();
};

module.exports = { logger, httpLogger };
