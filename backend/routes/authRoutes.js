const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);   // Guest -> becomes Customer
router.post('/login', loginUser);         // Any role logs in here
router.get('/me', protect, getMe);        // Any logged-in role

module.exports = router;
