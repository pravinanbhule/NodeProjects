const express = require('express');
const authenticateToken = require('../middlewares/auth');
const { registerUser, loginUser, getUserProfile } = require('../controllers/userController');
const router = express.Router();
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', authenticateToken, getUserProfile);

module.exports = router;