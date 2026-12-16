const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 60
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    phone: {
    type: String,
    trim: true,
    match: [/^\+?[0-9]{10,15}$/, 'Please enter a valid phone number']
},
    role: {
        type: String,
        enum: ['PATIENT', 'DOCTOR', 'RECEPTIONIST', 'ADMIN'],
        default: 'PATIENT'
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);