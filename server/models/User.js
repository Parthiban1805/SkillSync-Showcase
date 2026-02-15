const mongoose = require("mongoose");

// SECTION: User Schema
// Defines the structure for standard users (Admin/Faculty/etc.)
const userSchema = new mongoose.Schema({
    roll_no: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false }, // Don't return password by default
    role: { type: String, required: true, default: 'Student' }, // Default role
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
