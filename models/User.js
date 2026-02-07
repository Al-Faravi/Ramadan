const mongoose = require('mongoose');

// স্কিমা তৈরি
const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    gender: { type: String, enum: ['male', 'female'], required: true },
    location: {
        city: { type: String, default: 'Dhaka' },
        country: { type: String, default: 'Bangladesh' }
    },
    madhhab: { type: String, enum: ['hanafi', 'shafi'], default: 'hanafi' },
    createdAt: { type: Date, default: Date.now }
});

// ডিবাগিং এর জন্য লগ (এটি টার্মিনালে দেখালে বুঝব ফাইল লোড হয়েছে)
console.log("✅ User Model File Loaded Correctly");

// এক্সপোর্ট (সবচেয়ে গুরুত্বপূর্ণ লাইন)
module.exports = mongoose.model('User', userSchema);