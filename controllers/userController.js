const { userService } = require('../services');
const registerUser = async (req, res, next) => {
    // Logic to register a new user
    try {
        const registeredUser = await userService.registerUser(req.body);
        res.json(registeredUser);
    } catch (err) {
        next(err);
    }
}
const loginUser = async (req, res, next) => {
    try {
        const loggedInUser = await userService.loginUser(req.body.email, req.body.password);
        res.json(loggedInUser);
    } catch (err) {
        next(err);
    }
}
const getUserProfile = async (req, res, next) => {
    try {
        const userProfile = await userService.getUserProfile(req.user.email);
        res.json(userProfile);
    } catch (err) {
        next(err)
    }
}
module.exports = {
    registerUser,
    loginUser,
    getUserProfile
};