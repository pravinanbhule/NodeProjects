const { User } = require('../models');
const { AppError, NotFoundError } = require('../utils/errors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { generateToken } = require('./jwtTokenService');

const loginUser = async (email, password) => {
    // Logic to authenticate user
    if (!email || !password) {
        throw new AppError("Email and password are required", 400);
    }
    const user = await User.findOne({ where: { email } });
    if (!user) {
        throw new NotFoundError("User not found");
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new AppError("Invalid password", 401);
    }
    //generate token logic can be added here
    const token = await generateToken(user);
    return { user, accessToken: token };
};
const registerUser = async (userData) => {
    // Logic to register a new user
    if (!userData.email || !userData.password) {
        throw new AppError("Email and password are required", 400);
    }
    const existingUser = await User.findOne({ where: { email: userData.email } });
    if (existingUser) {
        throw new AppError("Email already in use", 400);
    }
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const newUser = await User.create({ email: userData.email, password: hashedPassword });
    return newUser;
}
const getUserProfile = async (email) => {
    // Logic to get user profile
    if (!email) {
        throw new AppError("Email is required", 400);
    }
    const user = await User.findOne({ where: { email } });
    if (!user) {
        throw new NotFoundError("User not found");
    }
    return user;
}
module.exports = {
    loginUser,
    registerUser,
    getUserProfile
};

