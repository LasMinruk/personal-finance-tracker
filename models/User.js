const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
    username: { 
        type: String, 
        required: true, 
        trim: true, 
        minlength: 3 
    }, // 🔹 Ensures username is trimmed and at least 3 characters long

    email: { 
        type: String, 
        required: true, 
        unique: true, 
        trim: true, 
        lowercase: true, 
        match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
    }, // 🔹 Enforces valid email format and case-insensitive uniqueness

    password: { 
        type: String, 
        required: true, 
        minlength: 6 
    }, // 🔹 Ensures password is at least 6 characters long

    role: { 
        type: String, 
        enum: ['admin', 'user'], 
        default: 'user' 
    } // 🔹 Defines user roles (default: "user")
}, 
{ 
    timestamps: true // 🔹 Adds `createdAt` and `updatedAt` timestamps
});

// 🔐 Hash password before saving
UserSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// 🔑 Compare entered password with stored hashed password
UserSchema.methods.comparePassword = async function (enteredPassword) {
    return bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
