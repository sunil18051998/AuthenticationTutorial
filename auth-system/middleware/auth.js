const { verifyToken } = require('../utils/jwt');

const requireAuth = (req, res, next) => {
    // Check session first
    if (req.session && req.session.userId) {
        req.userId = req.session.userId;
        return next();
    }

    // Check for JWT token
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.substring(7);
        
        try {
            const decoded = verifyToken(token);
            req.userId = decoded.userId;
            return next();
        } catch (error) {
            return res.status(401).json({ error: 'Invalid token' });
        }
    }

    // No authentication found
    res.status(401).json({ error: 'Authentication required' });
};

module.exports = { requireAuth };