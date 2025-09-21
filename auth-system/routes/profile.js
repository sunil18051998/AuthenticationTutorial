// routes/profile.js
const express = require('express');
const { requireAuth } = require('../middleware/auth');
const db = require('../database');

const router = express.Router();

router.get('/me', requireAuth, (req, res) => {
    db.get('SELECT id, email, created_at FROM users WHERE id = ?', 
        [req.userId], 
        (err, user) => {
            if (err || !user) {
                return res.status(404).json({ error: 'User not found' });
            }
            res.json({ user });
        }
    );
});

module.exports = router;