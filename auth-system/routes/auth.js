const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../database');

const { validateEmail, validatePassword } = require('../utils/validation');
const { generateToken } = require('../utils/jwt');

router.post('/signup', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!validateEmail(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        if (!validatePassword(password)) {
            return res.status(400).json({ error: 'Password must be at least 8 characters long and contain at least one number and one special character' });
        }

        db.get('SELECT id FROM users WHERE email = ?', [email], async (err, row) => {
            if (err) {
                return res.status(500).json({ error: 'Database error' });
            }

            if (row) {
                return res.status(409).json({ error: 'User already exists' });
            }

            // Hash password
            const saltRounds = 12;
            const passwordHash = await bcrypt.hash(password, saltRounds);

            // Store user
            db.run(
                'INSERT INTO users (email, password_hash) VALUES (?, ?)',
                [email, passwordHash],
                function (err) {
                    if (err) {
                        return res.status(500).json({ error: 'Error creating user' });
                    }

                    res.status(201).json({
                        message: 'User created successfully',
                        userId: this.lastID
                    });
                }
            );
        });

    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }

});

router.post('/login', (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        if (!validateEmail(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        if (!validatePassword(password)) {
            return res.status(400).json({ error: 'Password must be at least 8 characters long and contain at least one number and one special character' });
        }

        db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
            if (err) {
                return res.status(500).json({ error: 'Database error' });
            }

            if (!user) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }

            // Compare passwords
            const isPasswordValid = await bcrypt.compare(password, user.password_hash);

            if (!isPasswordValid) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }

            // Successful login - we'll add session/JWT in part 2
            // res.json({
            //     message: 'Login successful',
            //     userId: user.id
            // });
            if(isPasswordValid){

                if(req.query.useJwt === 'true'){
                    const token = generateToken(user.id);
                    return res.json({
                        message: 'Login successful',
                        token,
                        userId: user.id
                    });

                }

                 req.session.userId = user.id;
                req.session.email = user.email;

                res.json({
                    message: 'Login successful',
                    userId: user.id
                })

                
            }
        });

    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

router.post('/logout', (req, res) => {
    // Destroy session if it exists
    if (req.session) {
        req.session.destroy((err) => {
            if (err) {
                return res.status(500).json({ error: 'Could not log out' });
            }
            res.clearCookie('connect.sid');
            res.json({ message: 'Logout successful' });
        });
    } else {
        // For JWT, logout is client-side (just remove the token)
        res.json({ message: 'Logout successful' });
    }
});

module.exports = router;