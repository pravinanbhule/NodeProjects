const jwt = require('jsonwebtoken');
const { AppError } = require('../utils/errors');
const generateToken = (user) => {
    console.log(process.env.JWT_SECRET)
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });
    if (!token) {
        throw new AppError("Failed to generate token", 500);
    }
    return token;
}
module.exports = {
    generateToken
}