const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        enum: ['male', 'female'], // লিঙ্গ নির্ধারণ
        required: true
    },
    location: {
        city: { type: String, default: 'Dhaka' },
        country: { type: String, default: 'Bangladesh' }
    },
    madhhab: {
        type: String,
        enum: ['hanafi', 'shafi'], // আসরের ওয়াক্তের জন্য
        default: 'hanafi'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('User', userSchema);