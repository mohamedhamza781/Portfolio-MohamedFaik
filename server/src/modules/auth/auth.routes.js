const express = require('express');
const { login, getMe, changePassword, updateUsername } = require('./auth.controller');
const { protect } = require('./auth.middleware');

const router = express.Router();

router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/change-password', protect, changePassword);
router.put('/update-username', protect, updateUsername);

module.exports = router;
