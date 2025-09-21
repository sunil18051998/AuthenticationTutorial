const jwt = require('jsonwebtoken');

const generateToken = (userid) => {
    return jwt.sign(
        {userid},
        process.env.JWT_SECRET || 'fallback-jwt-secret',
        {expiresIn: '1h'}
    );

};

const verifyToken = (token) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET || 'fallback-jwt-secret');
    } catch (error) {
        throw new Error('Invalid token');
    }

};

module.exports = {
    generateToken,
    verifyToken
};