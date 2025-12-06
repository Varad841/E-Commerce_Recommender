const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            if (process.env.DB_STATUS === 'disconnected') {
                req.user = { _id: decoded.id, name: "Mock User", viewedProducts: [] };
            } else {
                req.user = await User.findById(decoded.id).select('-password');
            }

            next();
        } catch (error) {
            console.error(error);
            res.status(401).send({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).send({ message: 'Not authorized, no token' });
    }
};

module.exports = { protect };
