const jwt = require('jsonwebtoken');
const { AppError } = require('../utils/errors');
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
        throw new AppError("Access token is required", 401);
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
};
module.exports = authenticateToken;