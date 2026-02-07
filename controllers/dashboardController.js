const { Coordinates, CalculationMethod, PrayerTimes } = require('adhan');
const Tracker = require('../models/Tracker'); // ট্র্যাকার মডেল ইমপোর্ট

exports.getDashboard = async (req, res) => {
    try {
        const user = req.session.user;
        
        // ১. নামাজের সময় বের করা (Prayer Times Logic)
        // নোট: আপাতত ঢাকা হার্ডকোড করা, পরে আমরা ইউজারের city থেকে lat/lng বের করব
        const coordinates = new Coordinates(23.8103, 90.4125); 
        const date = new Date();
        
        const params = CalculationMethod.Karachi();
        params.madhab = user.madhhab === 'hanafi' ? 'hanafi' : 'shafi';
        
        const prayerTimes = new PrayerTimes(coordinates, date, params);
        
        // সময় ফরম্যাট করার ফাংশন
        const formatTime = (time) => {
            return time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        };

        // পরবর্তী ওয়াক্ত বের করা
        const nextPrayerName = prayerTimes.nextPrayer();
        const nextPrayerTimeObj = prayerTimes.timeForPrayer(nextPrayerName);
        const nextPrayerTime = nextPrayerTimeObj ? formatTime(nextPrayerTimeObj) : 'Tomorrow';

        // ২. ট্র্যাকার ডাটা আনা (Tracker Logic)
        // আজকের তারিখ YYYY-MM-DD ফরম্যাটে বের করা
        const todayStr = date.toISOString().split('T')[0];
        
        // ডাটাবেস চেক করা: এই ইউজার আজকের দিনে কোনো ডাটা সেভ করেছে কি না?
        let dailyTracker = await Tracker.findOne({ user: user.id, date: todayStr });

        // ৩. ড্যাশবোর্ডে ডাটা পাঠানো
        res.render('pages/dashboard', {
            title: 'Dashboard',
            user: user,
            
            // নামাজের সময়
            prayerTimes: {
                fajr: formatTime(prayerTimes.fajr),
                sunrise: formatTime(prayerTimes.sunrise),
                dhuhr: formatTime(prayerTimes.dhuhr),
                asr: formatTime(prayerTimes.asr),
                maghrib: formatTime(prayerTimes.maghrib),
                isha: formatTime(prayerTimes.isha)
            },
            
            // পরবর্তী ইভেন্ট
            nextPrayer: {
                name: nextPrayerName,
                time: nextPrayerTime
            },
            
            // আজকের তারিখ
            hijriDate: new Intl.DateTimeFormat('en-u-ca-islamic', {day: 'numeric', month: 'long', year: 'numeric'}).format(Date.now()),
            todayDate: todayStr,

            // ট্র্যাকার স্ট্যাটাস (যদি ডাটা না থাকে তবে null যাবে)
            tracker: dailyTracker 
        });

    } catch (err) {
        console.error("Dashboard Error:", err);
        res.status(500).send('Server Error');
    }
};