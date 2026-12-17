const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  sendContactMessage,
  getContactMessages,
  markAsRead,
  deleteContactMessage,
} = require('./contact.controller');
const { protect } = require('../auth');

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { success: false, message: 'محاولات كثيرة جداً، الرجاء المحاولة لاحقاً' },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post('/', contactLimiter, sendContactMessage);
router.get('/', protect, getContactMessages);
router.put('/:id/read', protect, markAsRead);
router.delete('/:id', protect, deleteContactMessage);

module.exports = router;
