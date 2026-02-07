const express = require('express');
const router = express.Router();
const { updateTracker } = require('../controllers/trackerController');

// ইউজার লগিন আছে কি না চেক করার মিডলওয়্যার (ইনলাইন)
const ensureAuth = (req, res, next) => {
    if (req.session.user) next();
    else res.status(401).json({ error: 'Unauthorized' });
};

// API Endpoint
router.post('/tracker/update', ensureAuth, updateTracker);

module.exports = router;