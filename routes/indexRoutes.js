const express = require('express');
const router = express.Router();
const { getDashboard } = require('../controllers/dashboardController');

// Dashboard Route (Protected)
router.get('/dashboard', (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/login');
    }
    next();
}, getDashboard);

module.exports = router;