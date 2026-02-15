// SECTION: Frontend Logger Utility (src/utils/logger.js)
// A simple, browser-compatible logger to replace the Node.js (Winston) logger.
// This provides a consistent interface for logging across the application.

const logger = {
    info: (message, ...args) => {
        console.log(message, ...args);
    },
    warn: (message, ...args) => {
        console.warn(message, ...args);
    },
    error: (message, ...args) => {
        console.error(message, ...args);
    },
};

// Use named export to match the import statement in api.js
export { logger };

