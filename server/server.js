require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const errorMiddleware = require('./middleware/errorMiddleware');
const logger = require('./utils/logger').logger;
const httpLogger = require('./utils/logger').httpLogger;

// Initialize Express
const app = express();

// --- Security Middleware ---
app.use(helmet());

// --- CORS Setup ---
const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
app.use(cors({
    origin: clientOrigin,
    credentials: true
}));

// --- Middleware ---
app.use(cookieParser());
app.use(express.json());

// --- Logging ---
app.use(httpLogger);

// --- Rate Limiting (Basic) ---
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
});
app.use(limiter);

// --- API Routes ---
app.use('/api', require('./routes'));

app.get('/', (req, res) => {
    res.json({ message: "SkillSync Showcase API is running" });
});

// --- Error Handling ---
app.use(errorMiddleware);

// --- Start Server ---
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        // Connect to Database (or mock if needed)
        await connectDB();

        app.listen(PORT, () => {
            logger.info(`✅ Showcase Backend running at http://localhost:${PORT}`);
            logger.info(`   Client Origin allowed: ${clientOrigin}`);
        });
    } catch (error) {
        logger.error("❌ Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
