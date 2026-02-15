// SECTION: User Controller (controllers/userController.js)
const User = require('../models/User');
const bcrypt = require('bcrypt');
const { logger } = require('../utils/logger');

/**
 * @desc    Get all users
 * @route   GET /api/users
 * @access  Admin
 */
exports.getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find({}).lean();
        res.json(users);
    } catch (err) {
        next(err);
    }
};

/**
 * @desc    Create a new user
 * @route   POST /api/users
 * @access  Admin
 */
exports.createUser = async (req, res, next) => {
    const { name, email, password, role, roll_no } = req.body;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: 'A user with this email already exists.' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role: role || 'Student',
            roll_no
        });

        await newUser.save();

        const userResponse = newUser.toObject();
        delete userResponse.password;

        logger.info(`New user created: ${email}`);
        res.status(201).json(userResponse);
    } catch (err) {
        next(err);
    }
};

/**
 * @desc    Update a user's details
 * @route   PUT /api/users/:id
 * @access  Admin
 */
exports.updateUser = async (req, res, next) => {
    const { id } = req.params;
    const { name, email, role, roll_no } = req.body;
    try {
        let user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }

        user.name = name || user.name;
        user.email = email || user.email;
        user.role = role || user.role;
        user.roll_no = roll_no || user.roll_no;

        await user.save();

        const userResponse = user.toObject();
        delete userResponse.password;
        res.json(userResponse);
    } catch (err) {
        next(err);
    }
};

/**
 * @desc    Delete a user
 * @route   DELETE /api/users/:id
 * @access  Admin
 */
exports.deleteUser = async (req, res, next) => {
    const { id } = req.params;
    try {
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }
        logger.info(`User deleted: ${user.email}`);
        res.json({ message: 'User deleted successfully.' });
    } catch (err) {
        next(err);
    }
};
