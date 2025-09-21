const session = require('express-session');
const memorystote = require('memorystore')(session);

const sessionMiddleware = session({
    secret: process.env.SESSION_SECRET || 'fallback-secret-change-in-production',
    resave: false,
    saveUninitialized: false,
    store: new memorystote({
        checkPeriod: 86400000 // prune expired entries every 24h
    }),
    cookie: {
        maxAge: 86400000, // 24 hours
        httpOnly: true,
       sameSite: 'lax', // Adjust based on your needs
       secure: process.env.NODE_ENV === 'production' // Set to true in production
    }
});

module.exports = sessionMiddleware;