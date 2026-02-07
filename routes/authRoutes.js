const express = require('express');
const router = express.Router();
const { registerUser, loginUser, logoutUser } = require('../controllers/authController');

// Register Page (GET) - ফর্ম দেখানো
router.get('/register', (req, res) => {
    res.render('pages/register', { title: 'Register', error: null });
});

// Register Logic (POST) - ডাটা সাবমিট করা
router.post('/register', registerUser);

// Login Page (GET)
router.get('/login', (req, res) => {
    res.render('pages/login', { title: 'Login', error: null });
});

// Login Logic (POST)
router.post('/login', loginUser);

// Logout
router.get('/logout', logoutUser);

module.exports = router;