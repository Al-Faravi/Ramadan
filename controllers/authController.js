const User = require('../models/User');
const bcrypt = require('bcryptjs');

// --- Register Logic ---
exports.registerUser = async (req, res) => {
    const { name, email, password, gender, city, madhhab } = req.body;

    try {
        // ১. চেক করি ইউজার আগে থেকেই আছে কি না
        let user = await User.findOne({ email });
        if (user) {
            return res.render('pages/register', { 
                title: 'Register', 
                error: 'এই ইমেইল দিয়ে ইতিমধ্যে একাউন্ট খোলা আছে।' 
            });
        }

        // ২. পাসওয়ার্ড এনক্রিপ্ট (Hash) করা
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // ৩. নতুন ইউজার তৈরি
        user = new User({
            name,
            email,
            password: hashedPassword,
            gender,
            location: { city: city || 'Dhaka' },
            madhhab: madhhab || 'hanafi' // ডিফল্ট হানাফি
        });

        await user.save();
        console.log("User Created Successfully");

        res.redirect('/login');

    } catch (err) {
        console.error("Register Error:", err);
        res.status(500).send('Server Error');
    }
};

// --- Login Logic ---
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        
        if (!user) {
            return res.render('pages/login', { 
                title: 'Login', 
                error: 'ভুল ইমেইল অথবা পাসওয়ার্ড' 
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) {
            return res.render('pages/login', { 
                title: 'Login', 
                error: 'ভুল ইমেইল অথবা পাসওয়ার্ড' 
            });
        }

        // ৪. সেশন তৈরি করা (সবচেয়ে গুরুত্বপূর্ণ ধাপ)
        req.session.user = {
            id: user._id,           // ট্র্যাকিং এর জন্য লাগবে
            name: user.name,
            email: user.email,
            gender: user.gender,
            city: user.location.city,
            madhhab: user.madhhab   // আসরের ওয়াক্তের জন্য লাগবে
        };

        res.redirect('/dashboard');

    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).send('Server Error');
    }
};

// --- Logout Logic ---
exports.logoutUser = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/');
    });
};