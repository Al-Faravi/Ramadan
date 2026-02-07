const Tracker = require('../models/Tracker');

// ১. আজকের ডাটা আপডেট বা তৈরি করা (Toggle)
exports.updateTracker = async (req, res) => {
    try {
        const userId = req.session.user.id;
        const { date, field, subField, value } = req.body; 
        // field = 'roza' or 'prayers', subField = 'fajr' (if prayers)

        // আজকের রেকর্ড খুঁজি, না থাকলে তৈরি করি (upsert)
        let tracker = await Tracker.findOne({ user: userId, date: date });

        if (!tracker) {
            tracker = new Tracker({
                user: userId,
                date: date
            });
        }

        // ডাটা আপডেট লজিক
        if (field === 'prayers' && subField) {
            tracker.prayers[subField] = value; // নামাজ আপডেট
        } else {
            tracker[field] = value; // রোজা বা তারাবিহ আপডেট
        }

        await tracker.save();
        res.json({ success: true, message: 'Updated successfully' });

    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// ২. ড্যাশবোর্ডে দেখানোর জন্য আজকের স্ট্যাটাস নেওয়া
exports.getDailyStatus = async (userId, dateStr) => {
    try {
        const tracker = await Tracker.findOne({ user: userId, date: dateStr });
        return tracker || null; // ডাটা না থাকলে null রিটার্ন করবে
    } catch (err) {
        console.error(err);
        return null;
    }
};