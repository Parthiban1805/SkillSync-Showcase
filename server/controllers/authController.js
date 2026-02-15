// SECTION: Auth Controller (controllers/authController.js)
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { logger } = require('../utils/logger');

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            const error = new Error('Email and password are required');
            error.statusCode = 400;
            throw error;
        }

        // Check for user
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            logger.warn(`Login failed: User not found for email ${email}`, { ip: req.ip });
            const error = new Error('Invalid credentials');
            error.statusCode = 401;
            throw error;
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            logger.warn(`Login failed: Invalid password for email ${email}`, { ip: req.ip });
            const error = new Error('Invalid credentials');
            error.statusCode = 401;
            throw error;
        }

        const userDetails = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            roll_no: user.roll_no
        };

        // Generate Token
        const token = jwt.sign(
            { userDetails },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        // Send Cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'Strict',
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });

        logger.info(`Login successful for user ${email}`, { ip: req.ip });

        res.status(200).json({
            message: "Login successful",
            user: userDetails,
        });

    } catch (error) {
        next(error);
    }
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
exports.logout = (req, res) => {
    res.cookie('token', 'none', {
        expires: new Date(Date.now() + 5 * 1000),
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'Strict',
    });
    logger.info(`User logged out successfully.`);
    res.status(200).json({ success: true, message: 'User logged out successfully' });
};

// @desc    Get current user profile
// @route   GET /api/auth/profile
// @access  Private
exports.getProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                roll_no: user.roll_no
            }
        });
    } catch (error) {
        next(error);
    }
};
