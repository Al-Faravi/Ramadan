const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const session = require('express-session');
// সেশন স্টোর হিসেবে connect-mongodb-session ব্যবহার করছি (ভার্সন সমস্যা এড়াতে)
const MongoDBStore = require('connect-mongodb-session')(session);

const connectDB = require('./config/db');

// রাউট ফাইল ইমপোর্ট
const authRoutes = require('./routes/authRoutes');
const indexRoutes = require('./routes/indexRoutes');
const apiRoutes = require('./routes/apiRoutes'); // নিশ্চিত করুন এই ফাইলটি তৈরি করেছেন

// Load Config
dotenv.config();

// Connect Database
connectDB();

const app = express();

// Body Parser
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Static Folder
app.use(express.static(path.join(__dirname, 'public')));

// Session Store Setup
const store = new MongoDBStore({
    uri: process.env.MONGO_URI,
    collection: 'sessions',
    expires: 1000 * 60 * 60 * 24 // 1 Day
});

store.on('error', function(error) {
    console.log('Session Store Error:', error);
});

// Session Middleware
app.use(session({
    secret: process.env.SESSION_SECRET,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 // 1 day
    },
    store: store,
    resave: true,
    saveUninitialized: true
}));

// View Engine Setup (EJS)
app.set('view engine', 'ejs');

// --- ROUTES ---

// ১. অথেনটিকেশন রাউট (Login/Register)
app.use('/', authRoutes);

// ২. মেইন পেজ রাউট (Dashboard)
app.use('/', indexRoutes);

// ৩. API রাউট (Tracker Update এর জন্য AJAX কল এখানে আসবে)
app.use('/api', apiRoutes); 

// ৪. ল্যান্ডিং পেজ (Root Route)
app.get('/', (req, res) => {
    if (req.session.user) {
        return res.redirect('/dashboard');
    }
    res.render('pages/index', { title: 'Ramadan Companion' });
});

// Server Start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});